import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function AdminAvatar() {
  return (
    <Avatar>
      <AvatarImage src="https://t4.ftcdn.net/jpg/14/20/16/07/360_F_1420160780_FUWXCiVa6I1RCoglVLURchS0DvHHWYrq.jpg" />
      <AvatarFallback>CN</AvatarFallback>
    </Avatar>
  );
}
