import {Column,
    CreateDateColumn,
    Entity,
    PrimaryGeneratedColumn,
    UpdateDateColumn} from 'typeorm';

@Entity('products')
export class Products {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        type: 'varchar',
    })
    name: string;

    @Column({
        type: 'varchar',
    })
    description: string;

    @Column({
        type: 'decimal',
        precision: 10,
        scale: 2,
    })
    price: number;

    @Column({
        type: 'int',
        default: 0,
    })
    stock: number;

    @Column({
        type: 'varchar',
    })
    category: string;

    @Column({
        type: 'boolean',
        default: true,
    })
    isActive: boolean;

    @CreateDateColumn()
    createdAt: Date;    

    @UpdateDateColumn()
    updatedAt: Date;
}
