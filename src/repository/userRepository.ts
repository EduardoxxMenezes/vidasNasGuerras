import AppDataSource from "../database/dataSource";
import { User } from "../model/user"
 
export class userRepository{
    private repositoryUser = AppDataSource.getRepository(User);
 
    async createUser(name: string, email: string, isRefugee: boolean, originCountry: string, password: string){
         const newUser = new User(name, email, password, isRefugee, originCountry,);
 
         return await this.repositoryUser.save(newUser)
    }
    async findUserByEmail(email: string) {
    return await this.repositoryUser.findOneBy({ userEmail: email });
  }
 
  async findUserById(id: number) {
    return await this.repositoryUser.findOne({ where: { id } });
  }
 
  async updateUser(id: number, fields: Partial<User>) {
    const existingUser = await this.findUserById(id);
    if (!existingUser) return null;
 
    Object.assign(existingUser, fields);
    return await this.repositoryUser.save(existingUser);
  }
 
  async deleteUser(id: number) {
    const existingUser = await this.findUserById(id);
    if (!existingUser) return null;
    return await this.repositoryUser.remove(existingUser);
  }
 
  async findAllUsers() {
    return await this.repositoryUser.find();
  }
}