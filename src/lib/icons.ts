/** Lucide icons referenced by name from data files. */
import { Bike, Car, Check, MessageCircle, TrainFront } from '@lucide/astro';

export const icons = {
  bike: Bike,
  car: Car,
  check: Check,
  message: MessageCircle,
  train: TrainFront,
};

export type IconName = keyof typeof icons;
