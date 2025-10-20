import { Router } from "express";
import { ChatService } from "./chat.service";
import { authenticate } from "../../middleware/auth.middleware";
import { validation } from "../../middleware/validation.middleware";
import * as validators from "./chat.validation";
import {
  cloudFileupload,
  fileValidation,
} from "../../utils/multer/clooud.multer";

const router = Router({ mergeParams: true });
const chatService: ChatService = new ChatService();


router.get(
  "/",
  authenticate,
  validation(validators.getChat),
  chatService.getChat
);

router.post(
  "/group",
  authenticate,
  cloudFileupload({ Validation: fileValidation.image }).single("attachment"),
  validation(validators.createChattingGroup),
  chatService.createChattingGroup.bind(chatService)
);

router.get(
  "/group/:groupId",
  authenticate,
  validation(validators.getChatGroup),
  chatService.getGroup
);

export default router;
