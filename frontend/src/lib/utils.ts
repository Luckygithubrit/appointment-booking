import { format, addMinutes, parse, isAfter } from 'date-fns';

export const generateTimeSlots = (
  start: string, 
  end: string, 
  duration: number, 
  bookedSlots: string[] = []
): string[] => {
  const slots: string[] = [];
  let current = parse(start, 'HH:mm', new Date());
  const endTime = parse(end, 'HH:mm', new Date());

  while (isAfter(endTime, current)) {
    const timeStr = format(current, 'HH:mm');
    if (!bookedSlots.includes(timeStr)) {
      slots.push(timeStr);
    }
    current = addMinutes(current, duration);
  }

  return slots;
};