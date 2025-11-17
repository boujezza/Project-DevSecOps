export interface Chat {
  id: number;
  title: string;
  messages: Message[];
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  senderName: string;
  text: string;  
  timestamp?: string;
  senderImage?: string;
  status: 'Sent' | 'Received';
}

