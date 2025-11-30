import { Entity, PrimaryGeneratedColumn, Column, BaseEntity, OneToMany } from "typeorm";
import { Hosts } from "./Hosts";

@Entity()
export class Addresses extends BaseEntity {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column("real")
  latitude!: number;

  @Column("real")
  longitude!: number;

  @Column()
  rua!: string;

  @Column()
  numero!: string;

  @Column()
  bairro!: string;

  @Column()
  cidade!: string;

  @Column()
  cep!: string;

   @OneToMany(() => Hosts, (host) => host.address)
  hosts!: Hosts[];
}
