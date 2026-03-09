import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";

import { RouterModule } from "@angular/router";
import { FormsModule } from "@angular/forms";


interface Lot {
  numero: number;
  nom: string;
  description: string;
  montantHT: number;
  montantTTC: number;
  soumis: boolean;
  attribue: boolean;
  delai: number;
}

interface Document {
  code: number;
  nomFichier: string;
  categorie: string;
  commentaire: string;
}

@Component({
  selector: "app-tender-form",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="form-page">
      <!-- Topbar -->
      <div class="form-topbar">
        <div class="breadcrumb">
          <span class="bc-root">RAISON SOCIALE DE LA SOCIÉTÉ</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span>Accueil</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span>Gestion des appels d'offres</span>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          <span class="bc-current">Ajouter un appel d'offres</span>
        </div>
        <div class="topbar-actions">
          <button class="btn-validate" *ngIf="activeTab !== 'donnees'">
            Valider la création
          </button>
          <button class="btn-validate-outline" *ngIf="activeTab === 'donnees'">
            Validation
          </button>
          <button class="btn-save" *ngIf="activeTab === 'donnees'">
            Enregistrer
          </button>
          <button class="btn-import" *ngIf="activeTab === 'lots'">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            Import
          </button>
          <button class="btn-new" *ngIf="activeTab === 'lots'">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Nouvel appel d'offres
          </button>
          <button class="btn-action" *ngIf="activeTab === 'lots'">
            + Action
          </button>
        </div>
      </div>

      <!-- Tabs -->
      <div class="tabs-bar">
        <button
          class="tab-btn"
          [class.active]="activeTab === 'donnees'"
          (click)="activeTab = 'donnees'"
        >
          Données de base
        </button>
        <button
          class="tab-btn"
          [class.active]="activeTab === 'lots'"
          (click)="activeTab = 'lots'"
        >
          Lots liés
        </button>
        <button
          class="tab-btn"
          [class.active]="activeTab === 'documents'"
          (click)="activeTab = 'documents'"
        >
          Documents rattachés
        </button>
      </div>

      <!-- ══ TAB 1: Données de base ══ -->
      <div class="tab-content" *ngIf="activeTab === 'donnees'">
        <div class="nouveau-badge">Nouveau</div>

        <div class="form-grid">
          <!-- Row 1 -->
          <div class="field">
            <label>Référence <span class="req">*</span></label>
            <input
              type="text"
              [(ngModel)]="form.reference"
              placeholder="Référence"
            />
          </div>
          <div class="field highlight">
            <label class="teal">Date de parution</label>
            <input
              type="text"
              [(ngModel)]="form.dateParution"
              placeholder="Date de parution"
            />
          </div>
          <div class="field">
            <label>Intitulé/Objet <span class="req">*</span></label>
            <input
              type="text"
              [(ngModel)]="form.intitule"
              placeholder="Intitulé/Objet"
            />
          </div>

          <!-- Row 2 -->
          <div class="field">
            <label
              >Tiers lié <span class="req">*</span>
              <small>(Client / Maître d'ouvrage)</small></label
            >
            <div class="select-wrap">
              <select [(ngModel)]="form.tiers">
                <option value="">Tiers lié*</option>
                <option>Client A</option>
                <option>Client B</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label>Étape <span class="req">*</span></label>
            <input type="text" [(ngModel)]="form.etape" placeholder="Étape*" />
          </div>
          <div class="field"></div>

          <!-- Row 3 -->
          <div class="field">
            <label
              >Catégorie liée <span class="req">*</span>
              <small>(Corps d'état pour le BTPH)</small></label
            >
            <div class="select-wrap">
              <select [(ngModel)]="form.categorie">
                <option value="">Catégories liée*</option>
                <option>Appel d'offre National</option>
                <option>Appel d'offre International</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label>Sous catégorie liée</label>
            <div class="select-wrap">
              <select [(ngModel)]="form.sousCategorie">
                <option value="">Sous catégories liée</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field"></div>
        </div>

        <!-- Description / Notes -->
        <div class="two-col-section">
          <div class="field">
            <label class="section-label">Description :</label>
            <textarea
              [(ngModel)]="form.description"
              rows="4"
              placeholder="Entrez une description..."
            ></textarea>
          </div>
          <div class="field">
            <label class="section-label">Notes :</label>
            <textarea
              [(ngModel)]="form.notes"
              rows="4"
              placeholder="Entrez des notes..."
            ></textarea>
          </div>
        </div>

        <!-- Person -->
        <div class="section-title teal">
          Personne chargée du retrait du CDC :
        </div>
        <div class="form-grid">
          <div class="field">
            <input
              type="text"
              [(ngModel)]="form.personneRetrait"
              placeholder="Nom et prénom"
            />
          </div>
          <div class="field">
            <input
              type="text"
              [(ngModel)]="form.personneContact"
              placeholder="Contact"
            />
          </div>
          <div class="field"></div>
        </div>

        <!-- Details section -->
        <div class="section-title teal">
          Détails sur l'appel d'offres et sur le retrait du cahier des charges :
        </div>

        <div class="form-grid">
          <div class="field full-span">
            <label class="teal">Adresse</label>
            <input
              type="text"
              [(ngModel)]="form.adresse"
              placeholder="Adresse"
            />
          </div>

          <div class="field">
            <label>Ville</label>
            <div class="select-wrap">
              <select [(ngModel)]="form.ville">
                <option value="">Ville</option>
                <option>Alger</option>
                <option>Oran</option>
                <option>Constantine</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label>Wilaya</label>
            <div class="select-wrap">
              <select [(ngModel)]="form.wilaya">
                <option value="">Wilaya</option>
                <option>Alger</option>
                <option>Oran</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label class="teal">Longitude</label>
            <input
              type="text"
              [(ngModel)]="form.longitude"
              placeholder="Longitude"
            />
          </div>
          <div class="field">
            <label class="teal">Latitude</label>
            <input
              type="text"
              [(ngModel)]="form.latitude"
              placeholder="Latitude"
            />
          </div>

          <div class="field">
            <label>Source (AO publié sur) :</label>
            <div class="select-wrap">
              <select [(ngModel)]="form.source">
                <option value="">AO publié sur :</option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label>Prix du cahier des charges</label>
            <input type="number" [(ngModel)]="form.prixCDC" placeholder="0" />
          </div>
          <div class="field">
            <label>Site web de la source :</label>
            <input
              type="text"
              [(ngModel)]="form.siteWeb"
              placeholder="URL source"
            />
          </div>
          <div class="field"></div>

          <div class="field">
            <label>Date limite de retrait du cahier des charges :</label>
            <div class="select-wrap">
              <select [(ngModel)]="form.dateLimiteRetrait">
                <option value="">
                  Date limite de retrait du cahier des charges :
                </option>
              </select>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </div>
          </div>
          <div class="field">
            <label class="teal">Téléphone à contacter :</label>
            <input
              type="text"
              [(ngModel)]="form.telephone"
              placeholder="Téléphone"
            />
          </div>
          <div class="field">
            <label class="teal">E-Mail :</label>
            <input type="email" [(ngModel)]="form.email" placeholder="E-Mail" />
          </div>
          <div class="field"></div>
        </div>
      </div>

      <!-- ══ TAB 2: Lots liés ══ -->
      <div class="tab-content" *ngIf="activeTab === 'lots'">
        <div class="lots-header">
          <h3>Gestion des lots du projet</h3>
          <button class="btn-configure">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <circle cx="12" cy="12" r="3" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"
              />
            </svg>
            Configurer colonnes
          </button>
        </div>

        <div class="lots-nb-field">
          <label>Nombre de lots <span class="req">*</span></label>
          <input
            type="number"
            [(ngModel)]="nombreLots"
            (ngModelChange)="updateLots()"
            placeholder="Nombre de lots*"
            [class.error]="lotError"
            min="0"
          />
          <span class="error-msg" *ngIf="lotError"
            >Le nombre de lots est requis.</span
          >
        </div>

        <div class="lots-table-wrap" *ngIf="lots.length > 0">
          <table class="lots-table">
            <thead>
              <tr>
                <th>N°</th>
                <th>NOM</th>
                <th>DESCRIPTION</th>
                <th>MONTANT HT (Estimé)</th>
                <th>MONTANT TTC (Estimé)</th>
                <th>SOUMIS</th>
                <th>ATTRIBUÉ</th>
                <th>DÉLAI (JOURS)</th>
                <th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let lot of lots">
                <td>{{ lot.numero }}</td>
                <td>
                  <input
                    class="cell-input teal-input"
                    type="text"
                    [(ngModel)]="lot.nom"
                    [placeholder]="'Lot ' + lot.numero"
                  />
                </td>
                <td>
                  <div class="textarea-wrap">
                    <textarea
                      class="cell-input"
                      [(ngModel)]="lot.description"
                      placeholder="Description"
                      rows="1"
                    ></textarea>
                  </div>
                </td>
                <td>
                  <input
                    class="cell-input teal-input"
                    type="number"
                    [(ngModel)]="lot.montantHT"
                    value="0"
                  />
                </td>
                <td>
                  <input
                    class="cell-input teal-input"
                    type="number"
                    [(ngModel)]="lot.montantTTC"
                    value="0"
                  />
                </td>
                <td>
                  <label class="check-label"
                    ><input type="checkbox" [(ngModel)]="lot.soumis" />
                    Soumis</label
                  >
                </td>
                <td>
                  <label class="check-label"
                    ><input type="checkbox" [(ngModel)]="lot.attribue" />
                    Attribué</label
                  >
                </td>
                <td>
                  <input
                    class="cell-input teal-input sm"
                    type="number"
                    [(ngModel)]="lot.delai"
                    value="0"
                  />
                </td>
                <td>
                  <button class="delete-btn" (click)="deleteLot(lot.numero)">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="3 6 5 6 21 6" />
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                      <path d="M10 11v6" />
                      <path d="M14 11v6" />
                      <path d="M9 6V4h6v2" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <div class="lots-summary">
            <div class="summary-row">
              <span>Résumé des lots</span>
            </div>
            <div class="summary-grid">
              <div>
                Total HT: <strong>{{ totalHT | number: "1.2-2" }} €</strong>
              </div>
              <div>
                Total TTC: <strong>{{ totalTTC | number: "1.2-2" }} €</strong>
              </div>
              <div>
                Lots soumis: <strong>{{ lotsSoumis }}</strong>
              </div>
              <div>
                Lots attribués: <strong>{{ lotsAttribues }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ══ TAB 3: Documents rattachés ══ -->
      <div class="tab-content" *ngIf="activeTab === 'documents'">
        <div class="upload-section">
          <label class="upload-label teal">Ajouter des fichiers joint</label>
          <div
            class="dropzone"
            (dragover)="$event.preventDefault()"
            (drop)="onDrop($event)"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#bbb"
              stroke-width="1.5"
            >
              <polyline points="16 16 12 12 8 16" />
              <line x1="12" y1="12" x2="12" y2="21" />
              <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
            </svg>
            <p>
              <span class="teal link-style">Cliquez pour télécharger</span> ou
              glisser déposer
            </p>
            <span class="drop-hint">Tout type de fichiers</span>
            <input
              type="file"
              class="file-input"
              (change)="onFileChange($event)"
              multiple
            />
          </div>
        </div>

        <div class="docs-table-wrap" *ngIf="documents.length > 0">
          <table class="docs-table">
            <thead>
              <tr>
                <th>CODE</th>
                <th>NOM DU FICHIER</th>
                <th>CATÉGORIE</th>
                <th>COMMENTAIRE</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let doc of documents; let i = index">
                <td>{{ doc.code }}</td>
                <td>{{ doc.nomFichier }}</td>
                <td>
                  <div class="cat-select-wrap">
                    <select [(ngModel)]="doc.categorie">
                      <option value="">Catégorie</option>
                      <option>Fiche technique</option>
                      <option>Cahier des charges</option>
                      <option>Offre financière</option>
                      <option>Autre</option>
                    </select>
                    <button class="cat-clear" (click)="doc.categorie = ''">
                      ×
                    </button>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </div>
                </td>
                <td>
                  <textarea
                    class="comment-input"
                    [(ngModel)]="doc.commentaire"
                    placeholder="Commentaire"
                    rows="2"
                  ></textarea>
                </td>
                <td>
                  <button class="delete-btn" (click)="deleteDoc(i)">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="15" y1="9" x2="9" y2="15" />
                      <line x1="9" y1="9" x2="15" y2="15" />
                    </svg>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>

          <div class="doc-actions">
            <button class="btn-cancel" (click)="cancelDoc()">Annuler</button>
            <button class="btn-valider" (click)="validerDocs()">Valider</button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      @import url("https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap");

      * {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
      }

      :host {
        font-family: "Nunito", sans-serif;
        display: block;
        background: #f4f6fb;
        min-height: 100vh;
      }

      /* ── Topbar ── */
      .form-topbar {
        background: white;
        border-bottom: 1px solid #e8ecf4;
        padding: 12px 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.04);
      }

      .breadcrumb {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12.5px;
        flex-wrap: wrap;
        color: #666;
      }

      .breadcrumb svg {
        width: 13px;
        height: 13px;
        color: #bbb;
      }
      .bc-root {
        font-weight: 700;
        color: #1a2744;
      }
      .bc-current {
        color: #888;
      }

      .topbar-actions {
        display: flex;
        gap: 8px;
        align-items: center;
      }

      .btn-validate {
        padding: 8px 20px;
        border: 1.5px solid #1a2744;
        border-radius: 50px;
        background: white;
        color: #1a2744;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        transition: all 0.18s;
      }

      .btn-validate:hover {
        background: #1a2744;
        color: white;
      }

      .btn-validate-outline {
        padding: 8px 20px;
        border: 1.5px solid #ccc;
        border-radius: 50px;
        background: #f4f6fb;
        color: #999;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
      }

      .btn-save {
        padding: 8px 20px;
        border: none;
        border-radius: 50px;
        background: linear-gradient(135deg, #1a2744, #2d4a7a);
        color: white;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(26, 39, 68, 0.2);
        transition: all 0.18s;
      }

      .btn-save:hover {
        transform: translateY(-1px);
      }

      .btn-import {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border: 1.5px solid #1a2744;
        border-radius: 50px;
        background: white;
        color: #1a2744;
        font-size: 12px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
      }

      .btn-import svg {
        width: 13px;
        height: 13px;
      }

      .btn-new {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border: none;
        border-radius: 50px;
        background: linear-gradient(135deg, #1a2744, #2d4a7a);
        color: white;
        font-size: 12px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
      }

      .btn-new svg {
        width: 13px;
        height: 13px;
      }

      .btn-action {
        padding: 8px 18px;
        border: none;
        border-radius: 50px;
        background: linear-gradient(135deg, #7c5cbf, #a78bfa);
        color: white;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        box-shadow: 0 4px 14px rgba(124, 92, 191, 0.25);
      }

      /* ── Tabs ── */
      .tabs-bar {
        display: flex;
        gap: 0;
        background: white;
        border-bottom: 2px solid #e8ecf4;
        padding: 0 28px;
      }

      .tab-btn {
        padding: 14px 24px;
        border: none;
        background: transparent;
        font-family: "Nunito", sans-serif;
        font-size: 13.5px;
        font-weight: 600;
        color: #888;
        cursor: pointer;
        border-bottom: 3px solid transparent;
        margin-bottom: -2px;
        transition: all 0.18s;
      }

      .tab-btn:hover {
        color: #1a7a6e;
      }

      .tab-btn.active {
        color: #1a7a6e;
        border-bottom-color: #1a7a6e;
        font-weight: 700;
      }

      /* ── Tab Content ── */
      .tab-content {
        padding: 28px;
        position: relative;
      }

      .nouveau-badge {
        position: absolute;
        top: 0;
        right: 0;
        background: linear-gradient(135deg, #1a9e8e, #0d7a6e);
        color: white;
        font-size: 13px;
        font-weight: 800;
        padding: 10px 20px 10px 30px;
        clip-path: polygon(15% 0%, 100% 0%, 100% 100%, 0% 100%);
        letter-spacing: 0.5px;
      }

      /* ── Form Grid ── */
      .form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr;
        gap: 20px 24px;
        margin-bottom: 24px;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .field.full-span {
        grid-column: 1 / -1;
      }

      .field label {
        font-size: 12px;
        font-weight: 700;
        color: #555;
        letter-spacing: 0.3px;
      }

      .field label small {
        font-weight: 400;
        color: #999;
        margin-left: 4px;
      }

      .field input,
      .field textarea {
        border: none;
        border-bottom: 1.5px solid #dde0ef;
        padding: 8px 0;
        font-size: 13px;
        font-family: "Nunito", sans-serif;
        color: #1a1a2e;
        outline: none;
        background: transparent;
        transition: border-color 0.2s;
        resize: none;
      }

      .field input:focus,
      .field textarea:focus {
        border-bottom-color: #1a9e8e;
      }
      .field input::placeholder,
      .field textarea::placeholder {
        color: #bbb;
        font-size: 12px;
      }

      .select-wrap {
        position: relative;
        display: flex;
        align-items: center;
      }

      .select-wrap select {
        width: 100%;
        border: none;
        border-bottom: 1.5px solid #dde0ef;
        padding: 8px 24px 8px 0;
        font-size: 13px;
        font-family: "Nunito", sans-serif;
        color: #555;
        outline: none;
        background: transparent;
        appearance: none;
        cursor: pointer;
      }

      .select-wrap svg {
        position: absolute;
        right: 0;
        width: 16px;
        height: 16px;
        color: #aaa;
        pointer-events: none;
      }

      .req {
        color: #ef4444;
      }
      .teal {
        color: #1a7a6e !important;
      }

      .two-col-section {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 24px;
        margin-bottom: 28px;
      }

      .section-label {
        font-size: 13px;
        font-weight: 700;
        color: #333;
        margin-bottom: 8px;
      }

      .section-title {
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 16px;
        padding-top: 8px;
      }

      .highlight input {
        color: #1a7a6e;
      }

      /* ── Lots Tab ── */
      .lots-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 20px;
      }

      .lots-header h3 {
        font-size: 14px;
        font-weight: 700;
        color: #1a2744;
      }

      .btn-configure {
        display: flex;
        align-items: center;
        gap: 6px;
        background: none;
        border: none;
        color: #666;
        font-size: 12px;
        font-family: "Nunito", sans-serif;
        font-weight: 600;
        cursor: pointer;
      }

      .btn-configure svg {
        width: 14px;
        height: 14px;
      }
      .btn-configure:hover {
        color: #1a7a6e;
      }

      .lots-nb-field {
        background: #f8fafd;
        border-radius: 10px;
        padding: 14px 18px;
        margin-bottom: 20px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        max-width: 100%;
      }

      .lots-nb-field label {
        font-size: 12px;
        font-weight: 700;
        color: #555;
      }

      .lots-nb-field input {
        border: none;
        border-bottom: 1.5px solid #dde0ef;
        padding: 6px 0;
        font-size: 14px;
        font-family: "Nunito", sans-serif;
        color: #1a1a2e;
        outline: none;
        background: transparent;
        width: 200px;
      }

      .lots-nb-field input.error {
        border-bottom-color: #ef4444;
      }
      .error-msg {
        font-size: 11px;
        color: #ef4444;
      }

      .lots-table-wrap {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      }

      .lots-table {
        width: 100%;
        border-collapse: collapse;
      }

      .lots-table th {
        padding: 10px 12px;
        text-align: left;
        font-size: 10px;
        font-weight: 700;
        color: #8a8fa8;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        background: #f8fafd;
        border-bottom: 1.5px solid #e8ecf4;
      }

      .lots-table td {
        padding: 10px 12px;
        font-size: 12px;
        color: #333;
        border-bottom: 1px solid #f0f2f8;
        vertical-align: middle;
      }

      .cell-input {
        border: none;
        border-bottom: 1.5px solid #dde0ef;
        padding: 4px 0;
        font-size: 12px;
        font-family: "Nunito", sans-serif;
        outline: none;
        background: transparent;
        width: 100%;
      }

      .teal-input {
        color: #1a7a6e;
      }
      .teal-input:focus {
        border-bottom-color: #1a7a6e;
      }
      .cell-input.sm {
        width: 60px;
      }

      .textarea-wrap textarea {
        resize: vertical;
        min-height: 28px;
      }

      .check-label {
        display: flex;
        align-items: center;
        gap: 5px;
        font-size: 11px;
        color: #555;
        cursor: pointer;
      }

      .check-label input[type="checkbox"] {
        accent-color: #1a7a6e;
      }

      .delete-btn {
        background: none;
        border: none;
        cursor: pointer;
        color: #ccc;
        padding: 4px;
        border-radius: 6px;
        display: flex;
        align-items: center;
        transition: all 0.15s;
      }

      .delete-btn:hover {
        color: #ef4444;
        background: #fff0f0;
      }
      .delete-btn svg {
        width: 15px;
        height: 15px;
      }

      .lots-summary {
        padding: 14px 18px;
        background: #f8fafd;
        border-top: 1.5px solid #e8ecf4;
      }

      .summary-row {
        font-size: 12px;
        font-weight: 700;
        color: #555;
        margin-bottom: 8px;
      }

      .summary-grid {
        display: grid;
        grid-template-columns: 1fr 1fr 1fr 1fr;
        gap: 8px;
        font-size: 12px;
        color: #555;
      }

      .summary-grid strong {
        color: #1a2744;
      }

      /* ── Documents Tab ── */
      .upload-section {
        margin-bottom: 24px;
      }

      .upload-label {
        display: block;
        font-size: 13px;
        font-weight: 700;
        margin-bottom: 12px;
      }

      .dropzone {
        border: 2px dashed #d0d5e8;
        border-radius: 14px;
        padding: 40px 24px;
        text-align: center;
        cursor: pointer;
        background: white;
        transition: border-color 0.2s;
        position: relative;
      }

      .dropzone:hover {
        border-color: #1a9e8e;
      }

      .dropzone svg {
        width: 40px;
        height: 40px;
        display: block;
        margin: 0 auto 12px;
      }

      .dropzone p {
        font-size: 13px;
        color: #555;
        margin-bottom: 4px;
      }

      .link-style {
        cursor: pointer;
        font-weight: 700;
      }

      .drop-hint {
        font-size: 11px;
        color: #aaa;
      }

      .file-input {
        position: absolute;
        inset: 0;
        opacity: 0;
        cursor: pointer;
        width: 100%;
        height: 100%;
      }

      .docs-table-wrap {
        background: white;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
      }

      .docs-table {
        width: 100%;
        border-collapse: collapse;
      }

      .docs-table th {
        padding: 10px 16px;
        text-align: left;
        font-size: 10px;
        font-weight: 700;
        color: #8a8fa8;
        letter-spacing: 0.8px;
        text-transform: uppercase;
        background: #f8fafd;
        border-bottom: 1.5px solid #e8ecf4;
      }

      .docs-table td {
        padding: 12px 16px;
        font-size: 13px;
        color: #333;
        border-bottom: 1px solid #f0f2f8;
        vertical-align: middle;
      }

      .cat-select-wrap {
        display: flex;
        align-items: center;
        border: 1.5px solid #dde0ef;
        border-radius: 8px;
        padding: 6px 10px;
        gap: 6px;
      }

      .cat-select-wrap select {
        border: none;
        background: transparent;
        outline: none;
        font-family: "Nunito", sans-serif;
        font-size: 12px;
        flex: 1;
      }

      .cat-select-wrap svg {
        width: 14px;
        height: 14px;
        color: #aaa;
      }

      .cat-clear {
        background: none;
        border: none;
        color: #aaa;
        font-size: 14px;
        cursor: pointer;
        line-height: 1;
      }

      .cat-clear:hover {
        color: #ef4444;
      }

      .comment-input {
        width: 100%;
        border: 1.5px solid #dde0ef;
        border-radius: 8px;
        padding: 8px 10px;
        font-family: "Nunito", sans-serif;
        font-size: 12px;
        outline: none;
        resize: vertical;
        transition: border-color 0.2s;
      }

      .comment-input:focus {
        border-color: #1a9e8e;
      }

      .doc-actions {
        display: flex;
        justify-content: center;
        gap: 12px;
        padding: 16px;
        border-top: 1px solid #f0f2f8;
      }

      .btn-cancel {
        padding: 9px 24px;
        border: 1.5px solid #dde0ef;
        border-radius: 50px;
        background: white;
        color: #555;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
      }

      .btn-valider {
        padding: 9px 24px;
        border: 1.5px solid #1a7a6e;
        border-radius: 50px;
        background: white;
        color: #1a7a6e;
        font-size: 13px;
        font-weight: 700;
        font-family: "Nunito", sans-serif;
        cursor: pointer;
        transition: all 0.18s;
      }

      .btn-valider:hover {
        background: #1a7a6e;
        color: white;
      }
    `,
  ],
})
export class TenderFormComponent {
  activeTab: "donnees" | "lots" | "documents" = "donnees";
  nombreLots: number | null = null;
  lotError = false;
  lots: Lot[] = [];
  documents: Document[] = [];

  form = {
    reference: "",
    dateParution: "",
    intitule: "",
    tiers: "",
    etape: "",
    categorie: "",
    sousCategorie: "",
    description: "",
    notes: "",
    personneRetrait: "",
    personneContact: "",
    adresse: "",
    ville: "",
    wilaya: "",
    longitude: "",
    latitude: "",
    source: "",
    prixCDC: 0,
    siteWeb: "",
    dateLimiteRetrait: "",
    telephone: "",
    email: "",
  };

  updateLots(): void {
    if (!this.nombreLots || this.nombreLots < 1) {
      this.lotError = true;
      this.lots = [];
      return;
    }
    this.lotError = false;
    const current = this.lots.length;
    const target = this.nombreLots;
    if (target > current) {
      for (let i = current + 1; i <= target; i++) {
        this.lots.push({
          numero: i,
          nom: "Lot " + i,
          description: "",
          montantHT: 0,
          montantTTC: 0,
          soumis: false,
          attribue: false,
          delai: 0,
        });
      }
    } else {
      this.lots = this.lots.slice(0, target);
    }
  }

  deleteLot(numero: number): void {
    this.lots = this.lots
      .filter((l) => l.numero !== numero)
      .map((l, i) => ({ ...l, numero: i + 1 }));
    this.nombreLots = this.lots.length;
  }

  get totalHT(): number {
    return this.lots.reduce((s, l) => s + (l.montantHT || 0), 0);
  }
  get totalTTC(): number {
    return this.lots.reduce((s, l) => s + (l.montantTTC || 0), 0);
  }
  get lotsSoumis(): number {
    return this.lots.filter((l) => l.soumis).length;
  }
  get lotsAttribues(): number {
    return this.lots.filter((l) => l.attribue).length;
  }

  onFileChange(event: any): void {
    const files: FileList = event.target.files;
    for (let i = 0; i < files.length; i++) {
      this.documents.push({
        code: this.documents.length,
        nomFichier: files[i].name,
        categorie: "",
        commentaire: "",
      });
    }
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    const files = event.dataTransfer?.files;
    if (files) {
      for (let i = 0; i < files.length; i++) {
        this.documents.push({
          code: this.documents.length,
          nomFichier: files[i].name,
          categorie: "",
          commentaire: "",
        });
      }
    }
  }

  deleteDoc(index: number): void {
    this.documents.splice(index, 1);
  }
  cancelDoc(): void {
    this.documents = [];
  }
  validerDocs(): void {
    console.log("Documents validated:", this.documents);
  }
}