CREATE TABLE tenders (
                         id                       BIGSERIAL PRIMARY KEY,
                         tender_ref_id            VARCHAR(100) NOT NULL UNIQUE,
                         title                    VARCHAR(500) NOT NULL,
                         department               VARCHAR(255) NOT NULL,
                         district                 VARCHAR(100) NOT NULL,
                         work_category_id         BIGINT NOT NULL,
                         estimated_cost           NUMERIC(15,2) NOT NULL,
                         emd                      NUMERIC(15,2) NOT NULL,
                         start_date               DATE NOT NULL,
                         submission_deadline      DATE NOT NULL,
                         contractor_class_required VARCHAR(10) NOT NULL,
                         source_url               VARCHAR(1000),
                         document_url             VARCHAR(1000),
                         created_at               TIMESTAMP NOT NULL DEFAULT now(),

                         CONSTRAINT fk_tender_work_category
                             FOREIGN KEY (work_category_id)
                                 REFERENCES work_categories(id)
);