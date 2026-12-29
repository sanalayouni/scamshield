package tn.scamshield.alert_service.messaging;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.*;

@Configuration
public class RabbitConfig {
    public static final String DANGER_QUEUE = "target.dangerous";

    @Bean
    Queue dangerQueue() { return new Queue(DANGER_QUEUE); }

    @Bean
    MessageConverter converter() { return new JacksonJsonMessageConverter(); }
}