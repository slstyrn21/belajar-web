use db_blog_posts;

show tables;

SELECT * FROM users;
SELECT * FROM blog_posts;
SELECT * FROM categories;
SELECT * FROM post_categories;
SELECT * FROM blog_posts
JOIN users ON blog_posts.author_id = users.id
JOIN post_categories ON blog_posts.id = post_categories.post_id
JOIN categories ON post_categories.category_id = categories.id;

# 1. tampilkan seluruh data posts yang ditulis oleh john doe
SELECT * FROM blog_posts INNER JOIN users ON blog_posts.author_id = users.id
WHERE users.name = "John Doe";

# 2. tampilkan category name, post title, author name yang memiliki category basic saja
SELECT categories.name AS "Category Name",
	   blog_posts.title AS "Post Title",
	   users.name AS "Author Name"
FROM blog_posts
JOIN users ON blog_posts.author_id = users.id
JOIN post_categories ON blog_posts.id = post_categories.post_id
JOIN categories ON post_categories.category_id = categories.id
WHERE categories.name = "Basic";

# 3. tampilkan category name, post title, dan body yang ditulis oleh robert dan frank
SELECT categories.name AS "Category Name",
	   blog_posts.title AS "Post Title",
	   blog_posts.body AS "Body"
FROM blog_posts
JOIN users ON blog_posts.author_id = users.id
JOIN post_categories ON blog_posts.id = post_categories.post_id
JOIN categories ON post_categories.category_id = categories.id
WHERE users.name IN ('Robert', 'Frank');

# 4. tampilkan nama penulis dan nama category untuk artikel yang memiliki lebih dari atau sama dengan dua category
SELECT 
    users.name AS "Author",
    categories.name AS "Category"
FROM blog_posts
JOIN users ON blog_posts.author_id = users.id
JOIN post_categories ON blog_posts.id = post_categories.post_id
JOIN categories ON post_categories.category_id = categories.id
WHERE blog_posts.id IN (
    SELECT post_id
    FROM post_categories
    GROUP BY post_id
    HAVING COUNT(DISTINCT category_id) >= 2
);

# 5. tampilkan nama penulis dan pos title untuk artikel yang memiliki hanya 1 category saja
SELECT users.name AS "Author",
	   blog_posts.title AS "Post Title"
FROM blog_posts
JOIN users ON blog_posts.author_id = users.id
JOIN post_categories ON blog_posts.id = post_categories.post_id
JOIN categories ON post_categories.category_id = categories.id
WHERE blog_posts.id IN (
    SELECT post_id
    FROM post_categories
    GROUP BY post_id
    HAVING COUNT(DISTINCT category_id) = 1
);
