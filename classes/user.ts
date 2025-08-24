class User {
    data
    error
    constructor(data){
        this.data = data
        this.error = []
    }

    createAccount(){
        const {email, name} = this.data
    }
}