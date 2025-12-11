import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent implements OnInit {
  @Input() nombre: string = '';
  @Input() apellido: string = '';
  @Input() edad: number = 0;
  @Input() correo: string = '';
  @Input() user: any; // puerta de entrada
  @Output() viewDetails = new EventEmitter<any>(); // puerta de salida
  @Output() deleteEvent = new EventEmitter<number>();
  constructor() { }

  ngOnInit(): void {
  }
  onCardClick(): void {
    this.viewDetails.emit(this.user.id);
  }
  onDelete(): void {
    if (confirm('¿Estas seguro de eliminar este usuario?')) {
      this.deleteEvent.emit(this.user.id)
    }
  }
}
