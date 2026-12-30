CREATE TABLE tasks (id text PRIMARY KEY, title text NOT NULL, status text NOT NULL, owner_name text NOT NULL, proposal_id text, checks_passed boolean NOT NULL DEFAULT false, decision text);
INSERT INTO tasks VALUES
('T-101','Update contact page','Finished','Alex','P-101',true,'pending'),
('T-102','Improve navigation','Finished','Sam','P-102',false,'pending'),
('T-103','Add help page','Running','Jo',NULL,false,NULL);
