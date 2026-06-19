CREATE TABLE contractor_profiles (
                                     id                BIGSERIAL PRIMARY KEY,
                                     user_id           BIGINT NOT NULL UNIQUE,
                                     company_name      VARCHAR(255) NOT NULL,
                                     district          VARCHAR(100) NOT NULL,
                                     contractor_class  VARCHAR(10)  NOT NULL,
                                     max_tender_value  NUMERIC(15,2) NOT NULL,
                                     created_at        TIMESTAMP NOT NULL DEFAULT now(),
                                     updated_at        TIMESTAMP NOT NULL DEFAULT now(),

                                     CONSTRAINT fk_contractor_user
                                         FOREIGN KEY (user_id)
                                             REFERENCES users(id)
                                             ON DELETE CASCADE
);