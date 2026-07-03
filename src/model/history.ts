import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate, OneToMany } from 'typeorm';
 
@Entity("History")
export class History{
 
    @PrimaryGeneratedColumn()
    id!: number;
 
    @Column({type: "varchar", length: 255, nullable: false})
    historyTitle: string;
 
    @Column({type: "text", length: 1000, nullable: false})
    historyContent: string;
 
    @Column({type: "longtext", nullable: false})
    historyMedia: string;
 
    @Column({type: "int", nullable: false})
    mapLatitute: number;
 
    @Column({type: "int", nullable: false})
    mapLongitute: number;
 
    constructor(
        historyTitle: string,
        historyContent: string,
        historyMedia: string,
        mapLatitute: number,
        mapLongitute: number
    ){
        this.historyTitle = historyTitle;
        this.historyContent = historyContent;
        this.historyMedia = historyMedia;
        this.mapLatitute = mapLatitute;
        this.mapLongitute = mapLongitute;
    }
}