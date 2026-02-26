CREATE DATABASE PruebaTecnica123;

USE PruebaTecnica123;

create table Usuario(
	Id int identity(1,1) primary key,
	Nombre varchar(50),
	Correo varchar(50),
	Edad int,
);
