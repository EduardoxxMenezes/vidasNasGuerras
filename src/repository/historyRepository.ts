import AppDataSource from "../database/dataSource";
import { History } from "../model/history";
 
export class historyRepository{
   private repositoryHistory = AppDataSource.getRepository(History);
 
   async createHistory(title: string, content: string, media: string, mapLatitute: number, mapLongitute: number){
        const newHistory = new History(title, content, media, mapLatitute, mapLongitute);
 
        return await this.repositoryHistory.save(newHistory);
   }
 
    async findHistoryByTitle(title: string) {
       return await this.repositoryHistory.findOneBy({ historyTitle: title });
     }
   
     async findHistoryById(id: number) {
       return await this.repositoryHistory.findOne({ where: { id } });
     }
   
     async updateHistory(id: number, fields: Partial<History>) {
       const existingHistory = await this.findHistoryById(id);
       if (!existingHistory) return null;
   
       Object.assign(existingHistory, fields);
       return await this.repositoryHistory.save(existingHistory);
     }
   
     async deleteHistory(id: number) {
       const existingUser = await this.findHistoryById(id);
       if (!existingUser) return null;
       return await this.repositoryHistory.remove(existingUser);
     }
   
     async findAllHistories() {
       return await this.repositoryHistory.find();
     }
}