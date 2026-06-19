CREATE TABLE work_categories (
                                 id   BIGSERIAL PRIMARY KEY,
                                 name VARCHAR(100) NOT NULL UNIQUE
);

INSERT INTO work_categories (name) VALUES
                                       ('Road Construction'),
                                       ('Building Construction'),
                                       ('Bridge Construction'),
                                       ('Electrical Works'),
                                       ('Water Supply'),
                                       ('Sewerage Works'),
                                       ('Irrigation'),
                                       ('Flood Control'),
                                       ('Forest Works'),
                                       ('Rural Development');