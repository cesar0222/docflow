import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NewTaxDocument, TaxDocument } from '../models/document.model';

@Injectable({ providedIn: 'root' })
export class DocumentsApiService {
  private readonly baseUrl = '/api/documents';

  constructor(private http: HttpClient) {}

  getAll(): Observable<TaxDocument[]> {
    return this.http.get<TaxDocument[]>(this.baseUrl);
  }

  getById(id: number): Observable<TaxDocument> {
    return this.http.get<TaxDocument>(`${this.baseUrl}/${id}`);
  }

  create(doc: Omit<TaxDocument, 'id'>): Observable<TaxDocument> {
    return this.http.post<TaxDocument>(this.baseUrl, doc);
  }

  update(doc: TaxDocument): Observable<TaxDocument> {
    return this.http.put<TaxDocument>(`${this.baseUrl}/${doc.id}`, doc);
  }

  static newDraft(data: NewTaxDocument, author: string): Omit<TaxDocument, 'id'> {
    const now = new Date().toISOString();
    return {
      ...data,
      status: 'DRAFT',
      author,
      updatedAt: now,
      history: [{ from: null, to: 'DRAFT', by: author, role: 'AUTHOR', at: now }],
    };
  }
}
