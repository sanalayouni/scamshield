package tn.scamshield.reputation_service.messaging;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.*;

@Configuration
public class RabbitConfig {
    public static final String QUEUE = "report.created";

    @Bean
    Queue reportQueue() { return new Queue(QUEUE); }

    @Bean
    MessageConverter converter() { return new JacksonJsonMessageConverter(); }
}