CREATE TABLE saved_tenders (
                               id            BIGSERIAL PRIMARY KEY,
                               contractor_id BIGINT NOT NULL,
                               tender_id     BIGINT NOT NULL,
                               saved_at      TIMESTAMP NOT NULL DEFAULT now(),

                               CONSTRAINT fk_saved_contractor
                                   FOREIGN KEY (contractor_id)
                                       REFERENCES contractor_profiles(id)
                                       ON DELETE CASCADE,

                               CONSTRAINT fk_saved_tender
                                   FOREIGN KEY (tender_id)
                                       REFERENCES tenders(id)
                                       ON DELETE CASCADE,

                               CONSTRAINT uq_saved_tender
                                   UNIQUE (contractor_id, tender_id)
);