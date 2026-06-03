package com.template.backend.evento;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventoSuggeritoRepository extends JpaRepository<EventoSuggerito, Long> {
  List<EventoSuggerito> findByEmail(String email);
}
