import { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { decodeToken } from "../../utils/security/token.security";
import { IAuthSocket } from "./gateway.interface";
import { ChatGateway } from "../chat/chat.gateway";
import { BadRequestException } from "../../utils/response/error.response";
export const connectedSockets = new Map<string, string>();

let io:undefined | Server = undefined


export const initializeIo = (httpServer: HttpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: "*",
    },
  });


  // middleware
  io.use(async (socket: IAuthSocket, next) => {
    try {
      const tokenResult = await decodeToken(
        socket.handshake?.auth.authorization || ""
      );

      
      let user: any;
      let decoded: any;

      if (tokenResult && typeof tokenResult === "object") {
        if ("user" in tokenResult && "decoded" in tokenResult) {
          user = (tokenResult as any).user;
          decoded = (tokenResult as any).decoded;
        } else {
         
          decoded = tokenResult;
          user = (tokenResult as any).user ?? (tokenResult as any);
        }
      } else {
        throw new Error("Invalid token result");
      }

      connectedSockets.set(user._id.toString(), socket.id);
      socket.credentials = { user, decoded };

      next();
    } catch (error) {
      next(error as any);
    }
  });

  //disconnection
  function disconnection (socket:IAuthSocket){
    return  socket.on("disconnect", () => {
      const userId = socket.credentials?.user._id?.toString() as string;
      connectedSockets.delete(userId);

      getIo().emit("offline_user", userId);
      console.log(`Logout from :: ${socket.id}`);
      console.log({ after_Disconnect: connectedSockets });
    });
  }

  const chatGateway:ChatGateway = new ChatGateway()
  io.on("connection", (socket: IAuthSocket) => {

    chatGateway.register(socket, getIo())

    disconnection(socket)

  });
};

export const getIo = ():Server=>{
  if (!io) {
    throw new BadRequestException("Fail to stablish server socket Io")
  }
  return io 
}