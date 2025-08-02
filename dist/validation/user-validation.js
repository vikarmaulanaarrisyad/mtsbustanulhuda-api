"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserValidation = void 0;
const zod_1 = require("zod");
class UserValidation {
}
exports.UserValidation = UserValidation;
UserValidation.REGISTER = zod_1.z.object({
    name: zod_1.z.string().min(1),
    username: zod_1.z.string().min(1),
    email: zod_1.z.string().min(1),
    password: zod_1.z.string().min(1),
});
UserValidation.LOGIN = zod_1.z.object({
    username: zod_1.z.string().min(1),
    password: zod_1.z.string().min(1),
});
UserValidation.UPDATE = zod_1.z.object({
    name: zod_1.z.string().min(1).optional(),
    password: zod_1.z.string().min(1).optional(),
});
