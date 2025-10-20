import { Model, Document } from 'mongoose';

export abstract class DatabaseRepository<T extends Document> {
  constructor(protected readonly model: Model<T>) {}

  async findById(id: string) {
    return this.model.findById(id);
  }

  async findOne(filter: any) {
    return this.model.findOne(filter);
  }

  async create(data: Partial<T>) {
    return this.model.create(data);
  }

  async findOneAndUpdate(filter: any, update: any) {
    return this.model.findOneAndUpdate(filter, update, { new: true });
  }

  async deleteOne(filter: any) {
    return this.model.deleteOne(filter);
  }
}