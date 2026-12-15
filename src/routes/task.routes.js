import { Router } from "express";
import {
  createSubTask,
  createTask,
  deleteSubTask,
  deleteTask,
  getTaskById,
  getTasks,
  updateSubTask,
  updateTask,
} from "../controllers/task.controllers.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  taskProjectParamSchema,
  taskParamsSchema,
  subTaskParamsSchema,
  createTaskSchema,
  updateTaskSchema,
  createSubTaskSchema,
  updateSubTaskSchema,
} from "../validators/task.validator.js";
import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";
import { upload } from "../middlewares/multer.middleware.js";
import { AvailableUserRole, UserRolesEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

router
  .route("/:projectId")
  .get(
    validate(taskProjectParamSchema),
    validateProjectPermission(AvailableUserRole),
    getTasks,
  )
  .post(
    validate(taskProjectParamSchema),
    validateProjectPermission([UserRolesEnum.ADMIN, UserRolesEnum.PROJECT_ADMIN]),
    upload.array("attachments", 5),
    validate(createTaskSchema),
    createTask,
  );

router
  .route("/:projectId/t/:taskId")
  .get(
    validate(taskParamsSchema),
    validateProjectPermission(AvailableUserRole),
    getTaskById,
  )
  .put(
    validate(taskParamsSchema),
    validateProjectPermission([UserRolesEnum.ADMIN, UserRolesEnum.PROJECT_ADMIN]),
    upload.array("attachments", 5),
    validate(updateTaskSchema),
    updateTask,
  )
  .delete(
    validate(taskParamsSchema),
    validateProjectPermission([UserRolesEnum.ADMIN, UserRolesEnum.PROJECT_ADMIN]),
    deleteTask,
  );

router
  .route("/:projectId/t/:taskId/subtasks")
  .post(
    validate(createSubTaskSchema),
    validateProjectPermission([UserRolesEnum.ADMIN, UserRolesEnum.PROJECT_ADMIN]),
    createSubTask,
  );

router
  .route("/:projectId/st/:subTaskId")
  .put(
    validate(updateSubTaskSchema),
    validateProjectPermission(AvailableUserRole),
    updateSubTask,
  )
  .delete(
    validate(subTaskParamsSchema),
    validateProjectPermission([UserRolesEnum.ADMIN, UserRolesEnum.PROJECT_ADMIN]),
    deleteSubTask,
  );

export default router;