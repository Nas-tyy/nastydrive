import { WebSocketGateway, WebSocketServer, SubscribeMessage, MessageBody, ConnectedSocket } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';

@WebSocketGateway({ cors: { origin: '*' }, namespace: '/realtime' })
export class RealtimeGateway {
  @WebSocketServer()
  server: Server;

  @SubscribeMessage('position')
  handlePosition(@MessageBody() data: any, @ConnectedSocket() client: Socket) {
    // Broadcast driver position to interested clients (MVP: broadcast all)
    this.server.emit('driver_position', data);
  }
}
