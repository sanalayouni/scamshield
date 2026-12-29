package tn.scamshield.gateway_service;

import java.security.Principal;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.cloud.gateway.filter.GlobalFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ServerWebExchange;
import reactor.core.publisher.Mono;

@Component
public class UserIdFilter implements GlobalFilter {

    @Override
    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {
        return exchange.getPrincipal()
                .map(Principal::getName)
                .defaultIfEmpty("")
                .flatMap(userId -> {
                    var request = exchange.getRequest().mutate()
                            .headers(h -> {
                                h.remove("X-User-Id");
                                if (!userId.isEmpty()) h.set("X-User-Id", userId);
                            })
                            .build();
                    return chain.filter(exchange.mutate().request(request).build());
                });
    }
}