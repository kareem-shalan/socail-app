import { HChatDOcument } from "../../DB/model/Chat.model";

export interface IGetCHatResponse {
    chat:Partial<HChatDOcument>
}