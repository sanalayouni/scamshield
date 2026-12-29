package tn.scamshield.reputation_service.messaging;

import org.springframework.amqp.core.Queue;
import org.springframework.amqp.support.converter.JacksonJsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.context.annotation.*;

@Configuration
public class RabbitConfig {
    public static final String QUEUE = "report.created";
    public static final String DANGER_QUEUE = "target.dangerous";
    @Bean
    Queue reportQueue() { return new Queue(QUEUE); }

    @Bean
    MessageConverter converter() { return new JacksonJsonMessageConverter(); }
    @Bean
Queue dangerQueue() { return new Queue(DANGER_QUEUE); }
}