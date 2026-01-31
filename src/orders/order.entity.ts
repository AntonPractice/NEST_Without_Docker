import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { User } from '../users/user.entity';
import { OrderItem } from './order-item.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column({ default: 'pending' })
  status: string; // pending, processing, shipped, delivered, cancelled

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column()
  shippingAddress: string;

  @Column()
  phone: string;

  @Column({ default: 'card' })
  paymentMethod: string; // card, cash, online

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => User, user => user.orders, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToMany(() => OrderItem, orderItem => orderItem.order, { cascade: true })
  items: OrderItem[];
}