CREATE TABLE reputations (
    id           BIGINT AUTO_INCREMENT PRIMARY KEY,
    target_type  VARCHAR(30)  NOT NULL,
    target       VARCHAR(255) NOT NULL,
    report_count INT          NOT NULL,
    risk_level   VARCHAR(30)  NOT NULL,
    updated_at   DATETIME(6)  NOT NULL,
    CONSTRAINT uk_target UNIQUE (target_type, target)
);