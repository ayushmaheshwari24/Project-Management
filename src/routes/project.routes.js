import { Router } from "express";
import {
  addMembersToProject,
  createProject,
  deleteMember,
  getProjects,
  getProjectsMembers,
  getProjectById,
  updateProject,
  updateMemberRole,
  deleteProject,
} from "../controllers/project.controller.js";
import { validate } from "../middlewares/validate.middleware.js";
import {
  projectIdParamSchema,
  createProjectSchema,
  updateProjectSchema,
  addMemberToProjectSchema,
  updateMemberRoleSchema,
  projectMemberParamsSchema,
} from "../validators/project.validator.js";
import {
  verifyJWT,
  validateProjectPermission,
} from "../middlewares/auth.middleware.js";
import { AvailableUserRole, UserRolesEnum } from "../utils/constants.js";

const router = Router();
router.use(verifyJWT);

router
  .route("/")
  .get(getProjects)
  .post(validate(createProjectSchema), createProject);

router
  .route("/:projectId")
  .get(
    validate(projectIdParamSchema),
    validateProjectPermission(AvailableUserRole),
    getProjectById,
  )
  .put(
    validate(updateProjectSchema),
    validateProjectPermission([UserRolesEnum.ADMIN]),
    updateProject,
  )
  .delete(
    validate(projectIdParamSchema),
    validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteProject,
  );

router
  .route("/:projectId/members")
  .get(
    validate(projectIdParamSchema),
    validateProjectPermission(AvailableUserRole),
    getProjectsMembers,
  )
  .post(
    validate(addMemberToProjectSchema),
    validateProjectPermission([UserRolesEnum.ADMIN]),
    addMembersToProject,
  );

router
  .route("/:projectId/members/:userId")
  .put(
    validate(updateMemberRoleSchema),
    validateProjectPermission([UserRolesEnum.ADMIN]),
    updateMemberRole,
  )
  .delete(
    validate(projectMemberParamsSchema),
    validateProjectPermission([UserRolesEnum.ADMIN]),
    deleteMember,
  );

export default router;