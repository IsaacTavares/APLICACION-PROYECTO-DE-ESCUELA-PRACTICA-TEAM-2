import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriasService } from '../../core/services/categorias.service';
import { BusquedaService } from '../../core/services/busqueda.service';

@Component({
    selector: 'app-categorias',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './categorias.component.html',
    styleUrls: ['./categorias.component.css']
})
export class CategoriasComponent implements OnInit {

    categorias: any[] = [];
    mostrarModal = false;
    modoEdicion = false;

    terminoBusqueda: string = '';

    nuevaCategoria: any = { nombreCategoria: '', descripcionCategoria: '' };

    constructor(private categoriasService: CategoriasService, private cd: ChangeDetectorRef, private busquedaService: BusquedaService) { }

    ngOnInit() {
        this.busquedaService.setTermino('');
        this.busquedaService.setBusquedaActiva(true);
        this.cargarCategorias();

        this.busquedaService.setPlaceholder('Buscar nombre de categoría ');

        this.busquedaService.termino$.subscribe(valor => {
            this.terminoBusqueda = valor.toLowerCase();
        });

    }

    cargarCategorias() {
        this.categoriasService.getCategorias().subscribe(data => {
            this.categorias = data;
            this.cd.detectChanges();
        });
    }

    getCategoriasFiltradas() {
        if (!this.terminoBusqueda) return this.categorias;

        const texto = this.terminoBusqueda.toLowerCase().trim();

        return this.categorias.filter(c => {
            const nombre = (c.nombreCategoria || '').toLowerCase();
            return nombre.includes(texto);
        });
    }



    abrirModal() {
        this.modoEdicion = false;
        this.nuevaCategoria = { nombreCategoria: '', descripcionCategoria: '' };
        this.mostrarModal = true;
    }

    cerrarModal() {
        this.mostrarModal = false;
    }

    guardarCategoria() {

        if (this.modoEdicion) {

            this.categoriasService.actualizarCategoria(this.nuevaCategoria.idCategoria, this.nuevaCategoria)
                .subscribe({
                    next: () => {
                        alert('Categoría actualizada correctamente');
                        this.cargarCategorias();
                        this.cerrarModal();
                    },
                    error: () => {
                        alert('Error al actualizar categoría');
                    }
                });

        } else {

            this.categoriasService.crearCategoria(this.nuevaCategoria)
                .subscribe({
                    next: () => {
                        alert('Categoría creada correctamente');
                        this.cargarCategorias();
                        this.cerrarModal();
                    },
                    error: () => {
                        alert('Error al crear categoría');
                    }
                });

        }
    }


    editar(categoria: any) {
        this.modoEdicion = true;
        this.nuevaCategoria = { ...categoria };
        this.mostrarModal = true;
    }

    eliminar(id: number) {
        if (confirm('¿Eliminar categoría?')) {
            this.categoriasService.eliminarCategoria(id).subscribe({
                next: (res: any) => {
                    alert(res.message || 'Categoría eliminada correctamente');
                    this.cargarCategorias();
                },
                error: (err) => {
                    alert(err.error.message || 'No se pudo eliminar la categoría');
                }
            });
        }
    }
}