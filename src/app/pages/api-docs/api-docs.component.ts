import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PublicHeaderComponent } from '../../shared/components/public-header/public-header.component';
import { PublicFooterComponent } from '../../shared/components/public-footer/public-footer.component';

/**
 * Documentation publique de l'API partenaire Dioks (création de commande
 * COD par intégration externe). Accessible sans connexion : destinée à être
 * partagée directement à un partenaire (ex. NDIMBEUL) avant même qu'il soit
 * connecté à son compte vendeur.
 */
@Component({
  selector: 'app-api-docs',
  standalone: true,
  imports: [CommonModule, RouterModule, PublicHeaderComponent, PublicFooterComponent],
  templateUrl: './api-docs.component.html'
})
export class ApiDocsComponent {
  readonly baseUrl = 'https://app.dioks.com/api';
}
