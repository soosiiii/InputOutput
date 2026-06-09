import { Component, signal } from '@angular/core';
import { ProductoCard } from './components/producto-card/producto-card'
import { Producto } from './model/producto/producto';


@Component({
  selector: 'app-root',
  imports: [ProductoCard],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  productos: Producto[] = [
  { id: 1, nombre: 'Teclado',  precio: 8500 },
  { id: 2, nombre: 'Mouse',    precio: 3200 },
  { id: 3, nombre: 'Monitor',  precio: 45000 },
];
onEliminado(id: number): void {
  this.productos = this.productos.filter(
    p => p.id !== id
  );
}

}