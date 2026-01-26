import { Router } from "express";
import { requireAuth } from "../middlewares/auth/auth.middleware.js";
import { loadUserContext } from "../middlewares/shared/loadUserContext.js";
import { podCreateLimit } from "../middlewares/pods/podcreateLimit.js";
import { validate } from "../middlewares/shared/validate.middleware.js";
import { createPodSchema } from "../validators/pods.validator.js";
import { getPodsData, getMyPods, getPublicPods, getPrivatePods } from "../controllers/pods/getPodsData.controller.js";
import { createPod } from "../controllers/pods/createPod.controller.js";
import { isSuperUser } from "../middlewares/shared/isSuperuser.js";
import { validatepodId } from "../middlewares/pods/podExists.js";
import { getPodById } from "../controllers/pods/getPodsData.controller.js";
import { canJoinPod } from "../middlewares/pods/canJoinPod.js";
import { joinPod } from "../controllers/pods/joinPod.controller.js";
import { requirePodMember } from "../middlewares/pods/requirePodMember.js";
import { requirePodRole } from "../middlewares/pods/requirePodRole.js";
import { updatePodId } from "../controllers/pods/podUpdate.controller.js";
import { deletePodId } from "../controllers/pods/deletePod.controller.js";
import { getPodMembers } from "../controllers/pods/getPodMembers.controller.js";
import { leavePod } from "../controllers/pods/leavePod.controller.js";

const router = Router();

// // ---------- PODS ----------
router.get("/", requireAuth, getPodsData);
router.get("/public", requireAuth, isSuperUser, getPublicPods);
router.get("/private", requireAuth, isSuperUser, getPrivatePods);
// router.get("/matchmake", auth, matchmakePods);
router.get("/@me", requireAuth, getMyPods);

// for creating a new pod, we will need to fist check if the user is authenticated, then check limit of pods created by user, validateCreatePodPayload(i.e. name, description, capacity, join policy etc) and then create the pod. 
// more importantly, a usercontext middleware to load user data
router.post("/", requireAuth, loadUserContext, podCreateLimit, validate(createPodSchema), createPod);

// // ---------- SINGLE POD ----------
router.get("/:podId", requireAuth, validatepodId, getPodById);
router.patch("/:podId", requireAuth, validatepodId, requirePodRole(["owner", "admin"]), updatePodId);
router.delete("/:podId", requireAuth, validatepodId, requirePodRole(["owner"]), deletePodId);

router.post("/:podId/join", requireAuth, validatepodId, canJoinPod, joinPod);


// // ---------- MEMBERS ----------
router.get("/:podId/members", requireAuth, validatepodId, requirePodMember, getPodMembers);
// router.post("/:podId/members", auth, joinPod);

router.delete("/:podId/leave", requireAuth, validatepodId, requirePodMember, leavePod);

// // ---------- INVITES ----------
// router.post("/:podId/invites", auth, podAdminOnly, createInvite);
// router.get("/invites/:code", auth, previewInvite);
// router.post("/invites/:code/accept", auth, acceptInvite);

// // ---------- CHANNELS ----------
// router.get("/:podId/channels", auth, getChannels);
// router.post("/:podId/channels", auth, podAdminOnly, createChannel);

export default router;
