# ScamShield

Check and report scams (phone number, email, link or social account) before trusting them.

A target with **1–2 reports** is `SUSPICIOUS`. With **3 or more**, it is `DANGEROUS` and an alert is created.

## Architecture

```
                         Client
                           │  JWT (Keycloak)
Config :8888 ◄──────  Gateway :8080  ──────► Discovery :8761
                  ┌────────┼────────┐
               report   reputation  alert
                :8081      :8082    :8083
                  │          │        │
              report_db reputation_db alert_db
```

| Service | Port | Role |
|---|---|---|
| config-service | 8888 | Central configuration |
| discovery-service | 8761 | Service registry (Eureka) |
| gateway-service | 8080 | Single entry point and security |
| report-service | 8081 | Saves reports |
| reputation-service | 8082 | Calculates the risk level |
| alert-service | 8083 | Saves alerts |

## Communication

- **Synchronous (OpenFeign):** report → reputation, to get the risk level.
- **Asynchronous (RabbitMQ):** report → `report.created` → reputation → `target.dangerous` → alert.

## Technologies

Java 17, Spring Boot 4.2.1, Spring Cloud 2026.0.0, MySQL (XAMPP, MariaDB), Flyway, RabbitMQ, Keycloak, Docker.

## Getting started

### 1. Requirements

Java 17, XAMPP, Docker Desktop.

### 2. Infrastructure

Start **MySQL** in XAMPP, then:

```powershell
docker compose up -d
```

The databases and tables are created automatically.

### 3. Keycloak (first time only)

Open http://localhost:8180 (`admin` / `admin`):

1. Create the realm `scamshield`.
2. Create the client `scamshield-client`: **Client authentication Off**, **Direct access grants** checked.
3. Create 3 users. Fill in email, first name and last name, turn **Email verified** on, and set a password with **Temporary Off**.

### 4. Services

Run this in each service folder, one terminal per service:

```powershell
.\mvnw.cmd spring-boot:run
```

Order: **config → discovery → report, reputation, alert → gateway**.

## API (through the Gateway)

| Method | URL | Token needed |
|---|---|---|
| GET | `/reports/check?type=LINK&target=example.com` | No |
| GET | `/reputations?type=LINK&target=example.com` | No |
| POST | `/reports` | Yes |
| GET | `/reports/mine` | Yes |
| GET | `/alerts` | Yes |

### Get a token

`POST http://localhost:8180/realms/scamshield/protocol/openid-connect/token`

Body (`x-www-form-urlencoded`): `grant_type=password`, `client_id=scamshield-client`, `username`, `password`.

Use the `access_token` as a **Bearer Token**. It expires after 5 minutes.

### Report example

```json
{
  "targetType": "LINK",
  "target": "fast-parcel.example",
  "category": "FAKE_DELIVERY",
  "description": "Asks for payment for a parcel I never ordered"
}
```

- `targetType`: `PHONE`, `EMAIL`, `LINK`, `SOCIAL_ACCOUNT`
- `category`: `FAKE_DELIVERY`, `FAKE_JOB`, `FAKE_SELLER`, `FAKE_CONTEST`, `OTHER`

## Test scenario

1. Report the same new target with 3 different users.
2. `GET /reports/check` shows `DANGEROUS`.
3. `GET /alerts` shows the new alert.

## Swagger (development)

- http://localhost:8081/swagger-ui/index.html
- http://localhost:8082/swagger-ui/index.html
- http://localhost:8083/swagger-ui/index.html

Swagger calls the services directly, without Keycloak. `POST /reports` then needs an `X-User-Id` header.

## Author

Sana, software engineering student at EPI Digital School.
