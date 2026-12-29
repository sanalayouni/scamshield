CREATE TABLE alerts (
    id          BIGINT AUTO_INCREMENT PRIMARY KEY,
    target_type VARCHAR(30)  NOT NULL,
    target      VARCHAR(255) NOT NULL,
    message     VARCHAR(500) NOT NULL,
    created_at  DATETIME(6)  NOT NULL
);