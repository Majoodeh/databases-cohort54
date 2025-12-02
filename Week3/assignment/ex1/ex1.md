-  member_id : it must be unique, but it is not because there are some id duplictes
-  food code and food description have multiple values, and there must be only 1 value per record.
-  there must be  different tables:
     - members
      - dinner
      - venue
      - food


   
   
tables and column to meet 3NF:

table members (
    member_id primary key INT,
    member_name varvhar(100)'
    member_address varchar(100)
)

table dinner (
    dinner_id primary key,
    dinner_date
)

table venue(
   venue_code primary key,
    venue_description 
)

table food(
    food_code primary key,
    food_description
)

table members_dinner(
    member_id,
    dinner_id,
    venue_code,
    food_code

    primary key (member_id, dinner_id),
    foreign key (dinner_id) references dinner(dinner_id),
    foreign key (food_code) references food(food_code),
    foreign key (member_id) references members_dinner(member_id)

)


