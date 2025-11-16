import { JWT_SECRET } from "../core/config.js";
import userModel from "../models/user.model.js";
import { AuthProviders } from "../types";
import jwt from "jsonwebtoken"

class UserService {
    data: any;
    errors: string[] | undefined | any;
    constructor(data: any) {
        this.data = data;
        this.errors = [];
    }

    private validateInput(requiredFields: string[]) {
        requiredFields.forEach((field) => {
            if (!this.data[field] || this.data[field].toString().trim() === "") {
                this.errors?.push(`${field} is required`);
            }
        });
        return this.errors?.length === 0;
    }

    async createUser() {
        const { email, password, signedWithThirdParty } = this.data;
        if (!this.validateInput(['name', 'email'])) {
            return { success: false, errors: this.errors };;
        }
        if (!signedWithThirdParty && !this.validateInput(['password'])) {
            return { success: false, errors: this.errors };
        }
        if (signedWithThirdParty && !this.validateInput(["provider"])) {
            return { success: false, errors: this.errors };
        }

        try {
            const user = await userModel.findOne({ email });
            if (user) {
                throw new Error("User already exists")
            }
            const newUser = new userModel({
                ...this.data,
                email,
                password
            });
            await newUser.save();
            const token = jwt.sign(
                {
                    id: newUser._id!,
                    email: newUser.email,
                    role: newUser.role!,
                },
                JWT_SECRET as string,
                { expiresIn: "30d" }
            );
            return { user: newUser, token };
        } catch (error) {
            console.log(error)
            throw error;
        }
    }

    async login(data: {
        email: string;
        password: string;
        provider?: AuthProviders;
        providerToken?: string;
    }) {
        const { email, password, provider, providerToken } = data;

        // Use the base UserModel — it covers all discriminators
        const user = await userModel.findByCredentials(
            email,
            password,
            provider,
            providerToken
        );

        const token = jwt.sign(
            {
                id: user._id!,
                email: user.email,
                role: user.role,
            },
            JWT_SECRET as string,
            { expiresIn: "30d" }
        );

        return {
            success: true,
            token,
            user,
        };
    }

    async updateUser() {
        if (!this.validateInput(["userId"])) {
            return { success: false, errors: this.errors }
        }
        const user = await userModel.findByIdAndUpdate(this.data.userId, this.data.newDetails, {new: true})
        return { success: true, user }
    }
}

export default UserService;