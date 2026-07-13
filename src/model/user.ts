import { Entity, PrimaryGeneratedColumn, Column, BeforeInsert, BeforeUpdate, OneToMany } from 'typeorm';
import bcrypt from "bcryptjs";
 
@Entity('User')
export class User{
 
    @PrimaryGeneratedColumn()
    id!: number;
 
    @Column({type: "varchar", length: 255, nullable: false})
    userName: string;
 
    @Column({type: "varchar", length: 255, nullable: false})
    userEmail: string;
 
    @Column({type: "bool"})
    userIsRefugee: boolean;
 
    @Column({type: "date"})
    userRegister!: Date;

    @Column({type: "varchar", length: 255, nullable: false})
    originCountry: string;
 
    @Column({type: "varchar", length: 255, nullable: false})
    userPassword: string;
 
    @Column({type: "varchar", length: 255, nullable: true})
    resetPasswordToken: string | null;
 
    @Column({type: "datetime", nullable: true})
    resetPasswordExpires: Date | null;
 
    oldPassword?: string;
 
    constructor(
        userName: string,
        userEmail: string,
        userPassword: string,
        userIsRefugee: boolean,
        originCountry: string
 
    ){
        this.userName = userName;
        this.userEmail = userEmail;
        this.userIsRefugee = userIsRefugee;
        this.userPassword = userPassword;
        this.originCountry = originCountry;
        this.resetPasswordToken = null;
        this.resetPasswordExpires = null;
    } 
 
    @BeforeInsert()
    async hashPasswordBeforeInsert(){
        const salt = await bcrypt.genSalt(10);
        this.userPassword = await bcrypt.hash(this.userPassword, salt);
    }
 
    @BeforeUpdate()
    async hashPasswordBeforeUpdate() {
        if(this.oldPassword && this.userPassword !== this.userPassword){
            const salt = await bcrypt.genSalt(10);
            this.userPassword = await bcrypt.hash(this.userPassword, salt);
        }
    }
 
    setPreviousPassword(password: string) {
        this.oldPassword = password;
    }
}