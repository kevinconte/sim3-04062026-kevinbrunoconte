package com.template.backend.evento;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "eventi_suggeriti")
public class EventoSuggerito {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, length = 255)
  private String titolo;

  @Column(nullable = false, length = 100)
  private String categoria;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String descrizione;

  @Column(nullable = false, length = 255)
  private String autore;

  @Column(nullable = false, length = 191)
  private String email;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private StatoApprovazione stato = StatoApprovazione.IN_ATTESA;

  protected EventoSuggerito() {}

  public EventoSuggerito(String titolo, String categoria, String descrizione, String autore, String email) {
    this.titolo = titolo;
    this.categoria = categoria;
    this.descrizione = descrizione;
    this.autore = autore;
    this.email = email;
    this.stato = StatoApprovazione.IN_ATTESA;
  }

  public Long getId() { return id; }
  public String getTitolo() { return titolo; }
  public String getCategoria() { return categoria; }
  public String getDescrizione() { return descrizione; }
  public String getAutore() { return autore; }
  public String getEmail() { return email; }
  public StatoApprovazione getStato() { return stato; }

  public void setStato(StatoApprovazione stato) { this.stato = stato; }
}
