CREATE TABLE reports (
    id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    target_type VARCHAR(30)  NOT NULL,
    target      VARCHAR(255) NOT NULL,
    category    VARCHAR(30)  NOT NULL,
    description VARCHAR(500) NOT NULL,
    reporter_id VARCHAR(100) NOT NULL,
    created_at  TIMESTAMP    NOT NULL,
    CONSTRAINT uk_report UNIQUE (reporter_id, target_type, target)
);