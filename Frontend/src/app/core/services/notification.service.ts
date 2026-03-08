import { Injectable } from "@angular/core";
import {
  HubConnection,
  HubConnectionBuilder,
  LogLevel,
} from "@microsoft/signalr";
import { BehaviorSubject } from "rxjs";
import { environment } from "../../../environments/environment";

@Injectable({
  providedIn: "root",
})
export class NotificationService {
  private hubConnection: HubConnection | null = null;
  private notificationsSubject = new BehaviorSubject<any[]>([]);
  public notifications$ = this.notificationsSubject.asObservable();

  constructor() {}

  startConnection(): void {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(environment.signalRUrl)
      .withAutomaticReconnect()
      .configureLogging(LogLevel.Information)
      .build();

    this.hubConnection
      .start()
      .then(() => {
        console.log("SignalR connection started");
        this.registerListeners();
      })
      .catch((err) =>
        console.error("Error while starting SignalR connection: " + err),
      );
  }

  stopConnection(): void {
    if (this.hubConnection) {
      this.hubConnection.stop().then(() => {
        console.log("SignalR connection stopped");
      });
    }
  }

  private registerListeners(): void {
    if (!this.hubConnection) return;

    this.hubConnection.on("ReceiveNotification", (notification: any) => {
      const currentNotifications = this.notificationsSubject.value;
      this.notificationsSubject.next([...currentNotifications, notification]);
    });

    this.hubConnection.on("TenderUpdated", (tender: any) => {
      console.log("Tender updated:", tender);
      // Handle tender update notification
    });

    this.hubConnection.on("BidReceived", (bid: any) => {
      console.log("New bid received:", bid);
      // Handle new bid notification
    });
  }

  sendNotification(message: string, userId?: string): void {
    if (this.hubConnection && this.hubConnection.state === "Connected") {
      this.hubConnection
        .invoke("SendNotification", message, userId)
        .catch((err) => console.error("Error sending notification:", err));
    }
  }

  joinGroup(groupName: string): void {
    if (this.hubConnection && this.hubConnection.state === "Connected") {
      this.hubConnection
        .invoke("JoinGroup", groupName)
        .catch((err) => console.error("Error joining group:", err));
    }
  }

  leaveGroup(groupName: string): void {
    if (this.hubConnection && this.hubConnection.state === "Connected") {
      this.hubConnection
        .invoke("LeaveGroup", groupName)
        .catch((err) => console.error("Error leaving group:", err));
    }
  }

  getConnectionState(): string {
    return this.hubConnection?.state || "Disconnected";
  }
}
