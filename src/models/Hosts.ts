import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, ManyToOne } from "typeorm";
import { Addresses } from "./Addresses";

@Entity()
export class Hosts extends BaseEntity{
   @PrimaryGeneratedColumn()
  id!: number;

  @Column({ nullable: false })
  patrimonio!: string;

  @Column()
  hostname!: string;

  @Column()
  ip!: string;

  @Column({ nullable: false })
  gateway!: string;

  @ManyToOne(() => Addresses, (address) => address.hosts, { nullable: false })
  address!: Addresses;

}
