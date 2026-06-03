package com.template.backend.evento;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/eventi")
public class EventoSuggeritoController {

  private final EventoSuggeritoRepository repository;

  public EventoSuggeritoController(EventoSuggeritoRepository repository) {
    this.repository = repository;
  }

  @PostMapping
  public ResponseEntity<Map<String, String>> creaEvento(@Valid @RequestBody EventoSuggeritoRequest request) {
    EventoSuggerito evento = new EventoSuggerito(
        request.titolo(),
        request.categoria(),
        request.descrizione(),
        request.autore(),
        request.email()
    );
    repository.save(evento);
    return ResponseEntity.status(HttpStatus.CREATED)
        .body(Map.of("message", "Evento suggerito inviato con successo"));
  }

  @GetMapping
  public List<EventoSuggerito> listaEventi() {
    return repository.findAll();
  }
}
