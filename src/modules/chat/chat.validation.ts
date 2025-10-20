import {z} from 'zod';

const generalFields = {
    id: z.string().min(1),
    file: (_validator?: any) => z.any().optional()
};
const fileValidation = {
    image: 'image'
};

export const getChat = {
    params:z.strictObject({
        userId:generalFields.id
    }),


    query:z.strictObject({
        page:z.coerce.number().int().min(1).optional(),
        size:z.coerce.number().int().min(1).optional(),
    })
}


export const createChattingGroup = {
    body:z.strictObject({
        participants:z.array(generalFields.id).min(1),
        group:z.string().min(2).max(5000),
        attachment:generalFields.file(fileValidation.image)
    }).superRefine((data, ctx) => {
        if (data.participants?.length && data.participants.length !== [...new Set(data.participants)].length) {
          ctx.addIssue({
            code:"custom",
            path:["participants"],
            message:"Duplicated tagged user "
          })
      }
    })
}


export const getChatGroup = {
  params: z.strictObject({
    userId: generalFields.id,
    groupId: generalFields.id,
  }),
  query: z.strictObject({
    page: z.coerce.number().int().min(1).optional(),
    size: z.coerce.number().int().min(1).optional(),
  }),
};
