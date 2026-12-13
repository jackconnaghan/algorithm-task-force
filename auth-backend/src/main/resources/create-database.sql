create
database if not exists auth_backend;
use
auth_backend;

-- drop table if exists wishlist_books, wishlists, reviews, roles, books, users;

create table users
(
    username varchar(255) primary key,
    password varchar(255)
);

create table roles
(
    username varchar(255) not null,
    role     varchar(250) not null,
    primary key (username, role),
    foreign key (username) references users (username) on delete cascade
);

insert into users (username, password)
values ('admin', '$2a$10$tBTfzHzjmQVKza3VSa5lsOX6/iL93xPVLlLXYg2FhT6a.jb1o6VDq');
insert into roles (username, role)
values ('admin', 'ADMIN');

insert into users (username, password)
values ('user', '$2a$10$tBTfzHzjmQVKza3VSa5lsOX6/iL93xPVLlLXYg2FhT6a.jb1o6VDq');
insert into roles (username, role)
values ('user', 'USER');

insert into users (username, password)
values ('dude', '$2a$10$tBTfzHzjmQVKza3VSa5lsOX6/iL93xPVLlLXYg2FhT6a.jb1o6VDq');
insert into roles (username, role)
values ('dude', 'USER');