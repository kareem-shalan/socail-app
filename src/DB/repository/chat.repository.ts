import { Document, Model, FilterQuery, ProjectionType, QueryOptions, PopulateOptions } from 'mongoose';
import { DatabaseRepository } from "./database.repository";
import { ChatModel, IChat } from "../model/Chat.model";

export class ChatRepository extends DatabaseRepository<IChat & Document> {
    constructor() {
        super(ChatModel as Model<IChat & Document>);
    }

    async findOneChat({
        filter,
        select = {},
        options,
        page = 1,
        size = 5,
    }: {
        filter?: FilterQuery<IChat>;
        select?: ProjectionType<IChat> | null;
        options?: QueryOptions<IChat> | null;
        page?: number;
        size?: number;
    }): Promise<(IChat & Document) | null> {
      page = Math.floor(!page ||page < 1 ? 1 : page);
      size = Math.floor(size < 1 || !size ? 5 : size);

     
    

        const doc = this.model.findOne(filter, {
            messages:{ $slice: [-(page * size), size]}

        });
        if (options?.populate) {
          doc.populate(options.populate as PopulateOptions[]);
        }
    
        if (options?.lean) {
          doc.lean(options.lean);
        }
        return await doc.exec();
      }
    


}

