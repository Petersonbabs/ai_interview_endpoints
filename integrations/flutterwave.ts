// @ts-ignore
import Flutterwave from "flutterwave-node-v3"
import dotEnv from "dotenv"
dotEnv.config()
console.log(process.env.FLW_SECRET_KEY)
const flw = new Flutterwave(process.env.FLW_PUBLIC_KEY as string, process.env.FLW_SECRET_KEY as string)

// ACTICATE SUBSCRIPTION
const activateSubscription = async () => {

    try {
        const payload = {
            "id": "4147" //This is the unique id of the subscription you want to activate. It is returned in the Get a subscription call as data.id
        }

        const response = await flw.Subscription.activate(payload)
        console.log(response);
    } catch (error) {
        console.log(error)
    }

}


// GET ALL SUBSCRIPTIONS
export const getAllSubcriptions = async (): Promise<{
    status: string;
    message: string;
    data: {
        link: string;
    };
}> => {
    try {
        const res = await flw.Subscription.fetch_all()
        return res
    } catch (error) {
        console.log(error)
        throw error
    }
}

export const getSubscription = async (email: string) => {

    try {
        const response = await flw.Subscription.get({ email })
        console.log(response);
    } catch (error) {
        console.log(error)
    }
}

export const cancelSubscription = async (id: string) => {
    const response = await flw.Subscription.cancel({ id })
}

