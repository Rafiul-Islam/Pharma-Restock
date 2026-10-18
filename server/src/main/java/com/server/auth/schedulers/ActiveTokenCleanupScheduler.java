package com.server.auth.schedulers;

import com.server.auth.repositories.ActiveTokenRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Slf4j
@RequiredArgsConstructor
@Service
public class ActiveTokenCleanupScheduler {

  private final ActiveTokenRepository activeTokenRepository;

  @Scheduled(fixedRateString = "${spring.jwt.access-token-expiration-in-milliseconds}", initialDelay = 0)
  public void cleanupExpiredTokens() {
    activeTokenRepository.deleteExpiredTokens(LocalDateTime.now());
    log.info("Active Token Cleanup Scheduler Working at {}", LocalDateTime.now());
  }
}
