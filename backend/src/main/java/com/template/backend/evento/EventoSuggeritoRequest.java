package com.template.backend.evento;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

public record EventoSuggeritoRequest(
    @NotBlank(message = "Il titolo è obbligatorio") String titolo,
    @NotBlank(message = "La categoria è obbligatoria") String categoria,
    @NotBlank(message = "La descrizione è obbligatoria") String descrizione,
    @NotBlank(message = "L'autore è obbligatorio") String autore,
    @NotBlank(message = "L'email è obbligatoria") @Email(message = "Email non valida") String email
) {}
