/* Nội dung viết tay: lược đồ, bài học, khuôn mẫu, điền khuyết, trả lời ngắn */
window.SCHEMAS = {
  SALES: {name: 'Bán hàng', from: 'Đề cuối kỳ 2025-2026 (dùng cho Phần 2 và Phần 3)', tables: [
    ['Customers', 'CustomerID INT PK', 'FirstName VARCHAR(255)', 'LastName VARCHAR(255)', 'Phone VARCHAR(25) NULL', 'Email VARCHAR(255)', 'Address VARCHAR(500) NULL'],
    ['Orders', 'OrderID INT PK', 'CustomerID INT FK→Customers', 'OrderDate DATE', 'ShippedDate DATE NULL'],
    ['OrderItems', 'OrderID INT PK, FK→Orders', 'ProductID INT PK, FK→Products', 'Quantity INT', 'Discount DECIMAL(4,2)'],
    ['Products', 'ProductID INT PK', 'ProductName VARCHAR(255)', 'ModelYear INT', 'ListPrice DECIMAL(10,2)']]},
  LIBRARY: {name: 'Thư viện', from: 'Ngân hàng đề cuối kỳ', tables: [
    ['Readers', 'ReaderID INT PK', 'FullName VARCHAR(255)', 'Phone VARCHAR(25) NULL', 'Email VARCHAR(255)', 'Faculty VARCHAR(100) NULL'],
    ['Loans', 'LoanID INT PK', 'ReaderID INT FK→Readers', 'LoanDate DATE', 'ReturnDate DATE NULL'],
    ['LoanDetails', 'LoanID INT PK, FK→Loans', 'BookID INT PK, FK→Books', 'LateDays INT'],
    ['Books', 'BookID INT PK', 'Title VARCHAR(255)', 'PublishYear INT', 'FinePerDay DECIMAL(10,2)']]},
  GYM: {name: 'Phòng gym', from: 'Ngân hàng đề cuối kỳ', tables: [
    ['Members', 'MemberID INT PK', 'FullName VARCHAR(255)', 'Phone VARCHAR(25) NULL', 'Email VARCHAR(255)', 'JoinDate DATE'],
    ['Subscriptions', 'SubscriptionID INT PK', 'MemberID INT FK→Members', 'StartDate DATE', 'EndDate DATE NULL'],
    ['SubscriptionDetails', 'SubscriptionID INT PK, FK→Subscriptions', 'ClassID INT PK, FK→Classes', 'Sessions INT', 'Discount DECIMAL(4,2)'],
    ['Classes', 'ClassID INT PK', 'ClassName VARCHAR(100)', 'Coach VARCHAR(100)', 'PricePerSession DECIMAL(10,2)']]},
  COFFEE: {name: 'Quán cà phê', from: 'Ngân hàng đề cuối kỳ', tables: [
    ['Customers', 'CustomerID INT PK', 'FullName VARCHAR(255)', 'Phone VARCHAR(25) NULL', 'Email VARCHAR(255)', 'Address VARCHAR(500) NULL'],
    ['Orders', 'OrderID INT PK', 'CustomerID INT FK→Customers', 'OrderDate DATE', 'PickupDate DATE NULL'],
    ['OrderDetails', 'OrderID INT PK, FK→Orders', 'DrinkID INT PK, FK→Drinks', 'Quantity INT', 'Discount DECIMAL(4,2)'],
    ['Drinks', 'DrinkID INT PK', 'DrinkName VARCHAR(255)', 'Category VARCHAR(50)', 'Price DECIMAL(10,2)']]},
  BOOKING: {name: 'Đặt vé máy bay', from: 'Đề cuối kỳ 2022-2023', tables: [
    ['FLIGHT', 'FLIGHT_ID PK', 'AIRLINE', 'NUM_OF_SEATS', 'DEPARTURE', 'ARRIVAL', 'DEPARTURE_DATETIME'],
    ['CUSTOMER', 'CUSTOMER_ID PK', 'FIRSTNAME', 'LASTNAME', 'ID_NUMBER', 'ADDRESS', 'PHONE'],
    ['BOOKING', 'BOOKING_CODE PK', 'CUSTOMER_ID FK→CUSTOMER', 'FLIGHT_ID FK→FLIGHT', 'CLASS']]},
  SHOP: {name: 'Cửa hàng', from: 'Đề giữa kỳ 2023-2024', tables: [
    ['Customer', 'cus_id PK', 'cus_name', 'address'],
    ['Employee', 'emp_id PK', 'emp_name', 'begin_date'],
    ['Product', 'prod_id PK', 'prod_name', 'price', 'quantity'],
    ['Invoice', 'prod_id FK→Product', 'cus_id FK→Customer', 'emp_id FK→Employee', 'inv_quantity']]}
};

/* 9 bài theo thứ tự học. Mỗi thẻ: [tiêu đề, giải thích, code (tùy chọn)] */
window.LESSONS = [
 {id: 1, icon: 'layers', tone: 'slate', title: 'Khái niệm nền & nhóm lệnh SQL', sub: 'Data, information, DBMS, data warehouse, DDL/DML/DCL/TCL',
  why: 'Ra trong trắc nghiệm và trả lời ngắn (What is data? Data khác information thế nào?). Học nhanh, ăn điểm chắc.',
  cards: [
   ['Data và Information', 'Data = sự kiện thô, chưa có ý nghĩa (ví dụ 37.5). Information = dữ liệu đã xử lý, có ngữ cảnh, dùng để ra quyết định (ví dụ "Nhiệt độ bệnh nhân A là 37.5°C, bình thường"). Thứ tự trong tháp DIKW: Data → Information → Knowledge → Wisdom.'],
   ['Database và DBMS', 'Database = tập dữ liệu có liên quan, được tổ chức. DBMS (hệ quản trị CSDL, ví dụ SQL Server) là phần mềm để định nghĩa, lưu trữ, truy vấn và bảo vệ CSDL. Mọi truy cập dữ liệu đều đi qua DBMS.'],
   ['Bảng, dòng, cột', 'Dòng = record (bản ghi, tuple). Cột = field (trường, thuộc tính). Khóa chính xác định duy nhất một dòng.'],
   ['Data warehouse', 'Kho dữ liệu gom dữ liệu lịch sử từ nhiều nguồn, đã làm sạch và thống nhất, chủ yếu chỉ đọc, dùng cho báo cáo và phân tích (BI).'],
   ['4 nhóm lệnh SQL', 'DDL định nghĩa cấu trúc: CREATE, ALTER, DROP, TRUNCATE.\nDML thao tác dữ liệu: SELECT, INSERT, UPDATE, DELETE.\nDCL phân quyền: GRANT, REVOKE, DENY.\nTCL điều khiển giao dịch: BEGIN TRAN, COMMIT, ROLLBACK, SAVE TRAN.'],
   ['SQL và T-SQL', 'SQL = Structured Query Language, là ngôn ngữ phi thủ tục: chỉ nói muốn lấy gì. T-SQL là bản mở rộng của Microsoft, thêm biến, IF, WHILE, procedure (giống PL/SQL của Oracle).'],
   ['DBA', 'Người quản trị CSDL (DBA) là cầu nối giữa CSDL và người dùng: cấp quyền, bảo mật, sao lưu, tối ưu.']],
  traps: ['ROLLBACK thuộc TCL, không phải DML.', 'GRANT/REVOKE/DENY thuộc DCL.', 'TRUNCATE là lệnh DDL dù nó xóa dữ liệu.']},
 {id: 2, icon: 'search', tone: 'blue', title: 'Truy vấn một bảng', sub: 'SELECT, WHERE, LIKE, NULL, IN, BETWEEN, ORDER BY, TOP, DISTINCT',
  why: 'Nhóm có nhiều câu trắc nghiệm nhất. Các câu Phần 2 (điền khuyết) cũng dựa trên phần này.',
  cards: [
   ['Khung câu SELECT', 'Thứ tự VIẾT: SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY (nhớ: S-F-W-G-H-O).', "SELECT ProductName, ListPrice\nFROM Products\nWHERE ListPrice < 1000\nORDER BY ListPrice DESC;"],
   ['LIKE và ký tự đại diện', "% = 0 hoặc nhiều ký tự, _ = đúng 1 ký tự, [a-c] = một ký tự từ a đến c, [^a-c] = không thuộc a–c.", "WHERE Title LIKE 'S%'      -- bắt đầu bằng S\nWHERE Name LIKE '%Nguyen'  -- kết thúc bằng Nguyen\nWHERE Name LIKE '%an%'     -- có chứa 'an'\nWHERE Name LIKE '[^e-g]%'  -- không bắt đầu bằng e, f, g"],
   ['NULL', 'NULL = chưa biết hoặc chưa có. KHÔNG dùng = NULL hay <> NULL, chỉ dùng IS NULL / IS NOT NULL.', "WHERE ReturnDate IS NULL      -- chưa trả\nWHERE Phone IS NOT NULL       -- có số điện thoại"],
   ['IN, BETWEEN, toán tử', "IN (a, b) = (= a OR = b). BETWEEN x AND y lấy cả hai đầu. Khác là <>. NOT đặt trước: NOT IN, NOT BETWEEN, NOT LIKE.", "WHERE City IN ('Hue', 'Da Nang')\nWHERE GPA NOT BETWEEN 2.0 AND 3.0"],
   ['ORDER BY, TOP, DISTINCT', 'ORDER BY mặc định ASC (tăng dần), cần giảm dần thì ghi DESC. TOP n lấy n dòng đầu (SQL Server không có LIMIT). DISTINCT bỏ dòng trùng.', "SELECT TOP 5 * FROM Orders ORDER BY OrderDate DESC;  -- 5 đơn mới nhất\nSELECT DISTINCT City FROM Customers;"]],
  traps: ["LIMIT, NOW(), LENGTH() là cú pháp MySQL. SQL Server dùng TOP, GETDATE(), LEN().", "Mới nhất / đắt nhất / nhiều nhất = DESC. Rẻ nhất / cũ nhất = ASC.", "Đề hỏi \"greater than\" thì dùng >, không phải >=."]},
 {id: 3, icon: 'sigma', tone: 'violet', title: 'Gộp nhóm & hàm', sub: 'COUNT, SUM, AVG, MIN, MAX, GROUP BY, HAVING, ISNULL, CAST, YEAR',
  why: 'Có trong mọi câu tự luận "top 3", "từ N trở lên" và trong ô điền [18], [22], [24], [25] của đề thật.',
  cards: [
   ['5 hàm gộp', 'COUNT(*) đếm mọi dòng. COUNT(cột) bỏ qua NULL. SUM, AVG, MIN, MAX cũng bỏ qua NULL.', "-- 100, 200, NULL, 300\nAVG(Amount) = (100+200+300)/3 = 200   -- không chia 4\nCOUNT(Amount) = 3,  COUNT(*) = 4"],
   ['GROUP BY', 'Gom các dòng cùng giá trị thành một nhóm, rồi tính hàm gộp cho từng nhóm. Quy tắc vàng: cột nào trong SELECT không nằm trong hàm gộp thì PHẢI có trong GROUP BY.', "SELECT P.ProductID, P.ProductName, SUM(OI.Quantity) AS Total\nFROM Products P JOIN OrderItems OI ON P.ProductID = OI.ProductID\nGROUP BY P.ProductID, P.ProductName;"],
   ['WHERE và HAVING', 'WHERE lọc từng DÒNG, chạy trước khi gộp nhóm, không dùng được hàm gộp. HAVING lọc các NHÓM, chạy sau GROUP BY, dùng với hàm gộp.', "SELECT CustomerID, COUNT(*) AS N\nFROM Orders\nWHERE OrderDate >= '2024-01-01'   -- lọc dòng\nGROUP BY CustomerID\nHAVING COUNT(*) > 5;              -- lọc nhóm"],
   ['Hàm hay gặp', "ISNULL(x, giá trị thay thế) · CAST(x AS VARCHAR(20)) · GETDATE() · YEAR(ngày) · LEN(chuỗi) · COUNT(DISTINCT cột)", "WHERE ModelYear < YEAR(GETDATE()) - 5   -- sản xuất hơn 5 năm trước\nSELECT ISNULL(Phone, 'N/A') FROM Customers;"],
   ['Đếm số nhóm (ô [22]–[25])', 'Muốn đếm "bao nhiêu khách có hơn 5 đơn" thì gom nhóm trong truy vấn con, rồi COUNT(*) ở ngoài.', "SELECT COUNT(*) AS NumberOfCustomers\nFROM (SELECT CustomerID FROM Orders\n      GROUP BY CustomerID\n      HAVING COUNT(OrderID) > 5) AS T;"]],
  traps: ['WHERE COUNT(*) > 2 là lỗi; phải viết HAVING.', 'Quên đưa cột tên vào GROUP BY sẽ bị lỗi, đây là lỗi mất điểm nhiều nhất.', '"Tổng số lượng" dùng SUM(Quantity); "số lần / số đơn" mới dùng COUNT.']},
 {id: 4, icon: 'link', tone: 'teal', title: 'Nối bảng & truy vấn con', sub: 'INNER/LEFT/RIGHT/FULL/CROSS JOIN, self join, subquery, EXISTS, UNION',
  why: 'Mọi câu Phần 3 đều phải JOIN. Dạng "chưa từng ..." (NOT EXISTS) gần như kỳ nào cũng ra.',
  cards: [
   ['INNER JOIN', 'Chỉ lấy các dòng khớp ở cả hai bảng; là loại phổ biến nhất (viết JOIN không thêm gì cũng là INNER JOIN). Điều kiện nối: khóa ngoại = khóa chính.', "SELECT O.OrderID, C.FirstName\nFROM Orders O\nJOIN Customers C ON O.CustomerID = C.CustomerID;"],
   ['LEFT / RIGHT / FULL', 'LEFT giữ đủ bảng bên TRÁI, RIGHT giữ đủ bảng bên PHẢI, FULL giữ đủ cả hai. Phía không khớp thì các cột là NULL.', "-- Khách chưa có đơn (cách 2)\nSELECT C.* FROM Customers C\nLEFT JOIN Orders O ON C.CustomerID = O.CustomerID\nWHERE O.OrderID IS NULL;"],
   ['CROSS và SELF JOIN', 'CROSS JOIN ghép mọi tổ hợp (3 dòng × 4 dòng = 12 dòng). Self join là nối bảng với chính nó, cần hai bí danh khác nhau.', "SELECT E.Name, M.Name AS Manager\nFROM Employees E JOIN Employees M ON E.ManagerID = M.EmpID;"],
   ['Truy vấn con', 'Đặt một SELECT bên trong SELECT khác. Dùng với IN thì truy vấn con chỉ được có MỘT cột.', "SELECT Name FROM Products\nWHERE Price > (SELECT AVG(Price) FROM Products);"],
   ['EXISTS / NOT EXISTS', 'EXISTS đúng khi truy vấn con có ít nhất 1 dòng. Đây là khuôn chuẩn cho dạng "chưa từng".', "SELECT * FROM Customers C\nWHERE NOT EXISTS (SELECT 1 FROM Orders O\n                  WHERE O.CustomerID = C.CustomerID);"],
   ['UNION, INTERSECT, EXCEPT', 'UNION gộp và bỏ dòng trùng; UNION ALL giữ dòng trùng. Hai truy vấn phải có CÙNG số cột. INTERSECT lấy phần chung, EXCEPT lấy phần chỉ có ở truy vấn đầu.']],
  traps: ['Xem bảng cần giữ đứng bên trái hay bên phải rồi mới chọn LEFT hay RIGHT (câu TB24 dùng RIGHT).', 'Cột trùng tên ở hai bảng phải ghi bí danh (B.FLIGHT_ID), nếu không sẽ bị lỗi "ambiguous".', 'UNION hai bảng khác số cột thì báo lỗi; số dòng khác nhau thì không sao.']},
 {id: 5, icon: 'table', tone: 'amber', title: 'Tạo bảng, ràng buộc & sửa dữ liệu', sub: 'CREATE/ALTER/DROP, kiểu dữ liệu, PK/FK/UNIQUE/CHECK/DEFAULT, INSERT/UPDATE/DELETE',
  why: 'Có rất nhiều câu trắc nghiệm, và các câu trả lời ngắn kiểu "viết lệnh tạo bảng / xóa cột / thêm CHECK".',
  cards: [
   ['CREATE TABLE đầy đủ', 'Khai báo cột, kiểu và ràng buộc.', "CREATE TABLE PRODUCT (\n    ProductID   INT PRIMARY KEY,\n    ProductName NVARCHAR(100) NOT NULL,\n    UnitPrice   DECIMAL(10,2) CHECK (UnitPrice > 0),\n    Description NVARCHAR(500) NULL\n);"],
   ['Kiểu dữ liệu', 'INT số nguyên · DECIMAL(10,2) tiền · NVARCHAR(n) chuỗi tiếng Việt (Unicode) · VARCHAR(n) chuỗi không dấu · DATE / DATETIME · BIT (0, 1, NULL) thay cho BOOLEAN.'],
   ['6 ràng buộc', 'PRIMARY KEY: duy nhất + NOT NULL, mỗi bảng chỉ 1. FOREIGN KEY ... REFERENCES: trỏ sang bảng cha. UNIQUE: chống trùng. CHECK: điều kiện. DEFAULT: giá trị mặc định. NOT NULL: bắt buộc nhập.', "CONSTRAINT FK_Orders_Customers FOREIGN KEY (CustomerID)\n    REFERENCES Customers(CustomerID) ON DELETE CASCADE"],
   ['Khóa ngoại hoạt động thế nào', 'Thêm dòng con có mã không tồn tại ở bảng cha thì bị lỗi. Xóa dòng cha khi còn dòng con thì bị lỗi, trừ khi có ON DELETE CASCADE (khi đó xóa luôn dòng con).'],
   ['ALTER TABLE', 'Sửa cấu trúc bảng đã có.', "ALTER TABLE Students ADD Email VARCHAR(100);\nALTER TABLE Product DROP COLUMN note;\nALTER TABLE Product ADD CONSTRAINT CHK_price CHECK (price >= 500);"],
   ['INSERT / UPDATE / DELETE', 'Thiếu WHERE thì UPDATE/DELETE áp dụng cho CẢ BẢNG.', "INSERT INTO Students (StudentID, FullName) VALUES (1, N'An');\nUPDATE Products SET Price = Price * 1.1 WHERE CategoryID = 2;\nDELETE FROM Students WHERE StudentID = 5;"],
   ['DELETE, TRUNCATE, DROP', 'DELETE xóa dòng, có WHERE. TRUNCATE xóa sạch mọi dòng, không có WHERE, bảng vẫn còn. DROP xóa luôn cả bảng.']],
  traps: ['Lệnh thêm dữ liệu dùng VALUES, có chữ S.', 'Xóa cột viết ALTER TABLE ... DROP COLUMN; thêm cột viết ALTER TABLE ... ADD (không có chữ COLUMN).', 'Khóa chính ghép nhiều cột vẫn chỉ là MỘT khóa chính.']},
 {id: 6, icon: 'code', tone: 'green', title: 'View & Stored procedure', sub: 'CREATE VIEW, tham số @, OUTPUT, DECLARE/SET, IF, EXEC, ALTER/DROP',
  why: 'Câu 26d luôn là viết một procedure tính tiền. Trắc nghiệm cũng hỏi định nghĩa view và procedure.',
  cards: [
   ['View', 'View là bảng ảo, chỉ lưu câu SELECT (định nghĩa truy vấn), không lưu dữ liệu. Chứa JOIN được. Dùng để đơn giản hóa truy vấn và giới hạn dữ liệu cho người dùng xem.', "CREATE VIEW vw_OrderInfo AS\nSELECT O.OrderID, C.FirstName, O.OrderDate\nFROM Orders O JOIN Customers C ON O.CustomerID = C.CustomerID;\n\nSELECT * FROM vw_OrderInfo;"],
   ['Stored procedure là gì', 'Một khối lệnh SQL được đặt tên, lưu trong CSDL và biên dịch sẵn (precompiled). Ưu điểm: tái sử dụng, nhanh, giảm lưu lượng mạng, bảo mật, dễ bảo trì. Nhược điểm: khó kiểm thử và gỡ lỗi.'],
   ['Khung procedure', 'Tham số đặt sau tên thủ tục, đều bắt đầu bằng @.', "CREATE PROCEDURE sp_GetMemberTotal\n    @MemberID INT\nAS\nBEGIN\n    SELECT SUM(...) AS Total\n    FROM ...\n    WHERE MemberID = @MemberID;\nEND;\n\nEXEC sp_GetMemberTotal @MemberID = 1;"],
   ['Biến và OUTPUT', 'DECLARE @x INT; gán bằng SET @x = 1 hoặc SELECT @x = COUNT(*) FROM ...; trả giá trị ra ngoài bằng tham số OUTPUT.', "CREATE PROCEDURE sp_Count @CusID INT, @Total INT OUTPUT\nAS SELECT @Total = COUNT(*) FROM Orders WHERE CustomerID = @CusID;\n\nDECLARE @t INT;\nEXEC sp_Count 1, @t OUTPUT;\nPRINT 'Total: ' + CAST(@t AS VARCHAR(10));"],
   ['IF, PRINT, RAISERROR', 'IF ... BEGIN ... END ELSE ... · PRINT in thông báo · RAISERROR(\'msg\', 16, 1) phát sinh lỗi · RETURN thoát thủ tục.'],
   ['Sửa và xóa', 'ALTER PROCEDURE để sửa code, DROP PROCEDURE để xóa, EXEC để gọi (không dùng CALL hay RUN).']],
  traps: ['Nối số vào chuỗi trong PRINT phải CAST(... AS VARCHAR).', 'Lỗi chính tả hay gặp: RAISERROR chỉ có một chữ E ở giữa.', '"Mỗi chi tiết" thì không GROUP BY; "tổng của một khách" thì SUM.']},
 {id: 7, icon: 'bolt', tone: 'pink', title: 'Trigger', sub: 'AFTER, INSTEAD OF, bảng inserted/deleted, RAISERROR + ROLLBACK',
  why: 'Câu 26c luôn là viết một trigger kiểm tra dữ liệu. Khuôn của nó gần như không đổi.',
  cards: [
   ['Trigger là gì', 'Một procedure đặc biệt, TỰ ĐỘNG chạy khi có INSERT, UPDATE hoặc DELETE trên bảng. Không gọi bằng EXEC. Một bảng có thể có nhiều trigger.'],
   ['Các loại', 'SQL Server chỉ có AFTER (= FOR) và INSTEAD OF (chạy thay cho lệnh gốc). KHÔNG có BEFORE. SELECT không kích hoạt trigger.'],
   ['inserted và deleted', 'INSERT: dòng mới nằm trong inserted. DELETE: dòng bị xóa nằm trong deleted. UPDATE: giá trị cũ nằm trong deleted, giá trị mới nằm trong inserted.'],
   ['Khuôn trigger kiểm tra (học thuộc)', 'Viết điều kiện của dòng SAI, có dòng sai thì báo lỗi và hủy thao tác.', "CREATE TRIGGER trg_CheckOrderDate\nON Orders\nAFTER INSERT\nAS\nBEGIN\n    IF EXISTS (SELECT 1 FROM inserted\n               WHERE OrderDate > CAST(GETDATE() AS DATE))\n    BEGIN\n        RAISERROR ('OrderDate cannot be in the future.', 16, 1);\n        ROLLBACK TRANSACTION;\n    END\nEND;"],
   ['Ưu và nhược điểm', 'Ưu: tự động, ép quy tắc nghiệp vụ một cách nhất quán, phản ứng tức thì, ghi log. Nhược: chạy ngầm nên khó gỡ lỗi, làm chậm INSERT/UPDATE/DELETE, các trigger có thể gọi dây chuyền lẫn nhau.']],
  traps: ['"Khi thêm hoặc sửa" thì viết AFTER INSERT, UPDATE.', '"Phải lớn hơn 0" thì điều kiện của dòng sai là <= 0.', 'Xóa trigger dùng DROP TRIGGER; DISABLE chỉ tạm tắt.']},
 {id: 8, icon: 'shield', tone: 'orange', title: 'Giao dịch & Index', sub: 'BEGIN TRAN/COMMIT/ROLLBACK, ACID, mức cô lập, lỗi tương tranh, clustered index',
  why: 'Trắc nghiệm hỏi đều. Đề giữa kỳ còn có câu tự luận viết transaction có đặt mức cô lập.',
  cards: [
   ['Transaction', 'Một đơn vị công việc gồm nhiều lệnh: hoặc làm xong hết, hoặc không làm gì.', "SET TRANSACTION ISOLATION LEVEL READ COMMITTED;\nBEGIN TRANSACTION;\n    UPDATE Account SET Balance = Balance - 50 WHERE ID = 'A';\n    UPDATE Account SET Balance = Balance + 50 WHERE ID = 'B';\nCOMMIT TRANSACTION;   -- lỗi thì ROLLBACK TRANSACTION"],
   ['ACID', 'Atomicity: tất cả hoặc không gì cả. Consistency: trước và sau giao dịch dữ liệu đều hợp lệ. Isolation: giao dịch đồng thời không xen vào nhau. Durability: đã COMMIT thì không mất, kể cả khi sập máy.'],
   ['Lỗi tương tranh', 'Lost update: hai người cùng ghi đè lên nhau. Dirty read: đọc dữ liệu chưa COMMIT. Non-repeatable read: đọc lại thì giá trị đã đổi. Phantom read: đọc lại thì có thêm dòng mới.'],
   ['4 mức cô lập (thấp → cao)', 'READ UNCOMMITTED → READ COMMITTED (mặc định) → REPEATABLE READ → SERIALIZABLE. Càng cao càng an toàn nhưng càng chậm và chạy đồng thời được càng ít.'],
   ['Khóa (lock)', 'Shared lock (S) dùng khi đọc, nhiều người đọc cùng lúc được. Exclusive lock (X) dùng khi ghi, người khác phải chờ. Hai giao dịch chờ nhau mãi gọi là deadlock.'],
   ['Index', 'Giúp tìm dữ liệu nhanh, đổi lại tốn chỗ lưu và làm chậm INSERT/UPDATE/DELETE. Clustered index sắp xếp vật lý các dòng, mỗi bảng chỉ có 1. Non-clustered là bảng tra cứu riêng, có nhiều cái. Ngoài ra có unique index và composite index (nhiều cột).', "CREATE NONCLUSTERED INDEX idx_Customer_City ON Customers(City);"]],
  traps: ['SQL Server dùng BEGIN TRANSACTION, không phải START TRANSACTION.', 'SET TRANSACTION ISOLATION LEVEL đặt TRƯỚC BEGIN TRANSACTION.', 'Mức mặc định là READ COMMITTED.']},
 {id: 9, icon: 'key', tone: 'sky', title: 'Bảo mật & phân quyền', sub: 'Login, User, GRANT, REVOKE, DENY, WITH GRANT OPTION, xác thực',
  why: 'Trả lời ngắn gần như kỳ nào cũng có 2–3 câu "viết lệnh tạo login / user / cấp quyền".',
  cards: [
   ['Login và User', 'Login dùng để vào MÁY CHỦ SQL Server. User dùng để vào một CSDL cụ thể, và phải gắn với một login.', "CREATE LOGIN Login1 WITH PASSWORD = 'abc@123';\nCREATE USER Student1 FOR LOGIN Login1;"],
   ['GRANT', 'Cấp quyền SELECT, INSERT, UPDATE, DELETE, EXECUTE, REFERENCES. Có thể cấp riêng cho từng cột. Thêm WITH GRANT OPTION thì người nhận được phép cấp lại cho người khác.', "GRANT SELECT, INSERT ON Product TO Emp1 WITH GRANT OPTION;\nGRANT SELECT (NAME, PHONE) ON CUSTOMER TO Student1;"],
   ['REVOKE và DENY', 'REVOKE thu hồi quyền đã cấp (dùng FROM). DENY cấm hẳn, thắng cả quyền được cấp qua role.', "REVOKE INSERT ON CUSTOMER FROM Student1;\nDENY DELETE ON Orders TO Emp1;"],
   ['Chế độ xác thực', 'Windows Authentication: dùng tài khoản Windows. Mixed Mode: Windows + tài khoản SQL Server (login có mật khẩu).'],
   ['Vai trò (role)', 'Server role (ví dụ sysadmin, dbcreator) và database role (ví dụ db_owner, db_datareader, db_datawriter) giúp cấp quyền theo nhóm.']],
  traps: ["CREATE LOGIN phải có dấu =: WITH PASSWORD = '...'.", 'CREATE USER ... FOR LOGIN ..., không viết tên trong dấu nháy.', 'GRANT ... TO, nhưng REVOKE ... FROM.']}
];

/* Khuôn mẫu Phần 3 */
window.PATTERNS = [
 {id: 'never', title: 'Chưa từng …', hint: 'never / no ... has / have not', tone: 'teal',
  how: 'Lấy bảng chính, rồi NOT EXISTS sang bảng giao dịch, nối bằng khóa.',
  code: "SELECT *\nFROM <BảngChính> X\nWHERE NOT EXISTS (\n    SELECT 1 FROM <BảngGiaoDịch> Y\n    WHERE Y.<Khóa> = X.<Khóa>\n);"},
 {id: 'top', title: 'Top N … nhiều nhất', hint: 'top 3 / highest total', tone: 'blue',
  how: 'JOIN để lấy tên, GROUP BY, SUM, ORDER BY ... DESC, rồi TOP n.',
  code: "SELECT TOP 3 X.<Mã>, X.<Tên>, SUM(Y.<SốLượng>) AS Total\nFROM <BảngTên> X\nJOIN <BảngChiTiết> Y ON X.<Mã> = Y.<Mã>\nGROUP BY X.<Mã>, X.<Tên>\nORDER BY Total DESC;"},
 {id: 'having', title: 'Từ N trở lên / cả hai', hint: 'at least / more than / both', tone: 'violet',
  how: 'Điều kiện trên dòng đặt ở WHERE, điều kiện trên nhóm đặt ở HAVING.',
  code: "SELECT X.<Mã>, X.<Tên>, COUNT(*) AS N      -- hoặc SUM(...)\nFROM <Bảng1> X JOIN <Bảng2> Y ON X.<Mã> = Y.<Mã>\nWHERE <điều kiện từng dòng>\nGROUP BY X.<Mã>, X.<Tên>\nHAVING COUNT(*) >= 2;"},
 {id: 'proc', title: 'Thủ tục tính tiền', hint: 'stored procedure ... receives ... returns total', tone: 'green',
  how: 'Tham số @, JOIN tới bảng có giá, SUM(SL × Giá × (1 − Giảm)), lọc theo tham số.',
  code: "CREATE PROCEDURE sp_<Tên>\n    @<Mã> INT\nAS\nBEGIN\n    SELECT SUM(Y.<SL> * Z.<Giá> * (1 - Y.Discount)) AS Total\n    FROM <Bảng> X\n    JOIN <ChiTiết> Y ON ...\n    JOIN <BảngGiá> Z ON ...\n    WHERE X.<Mã> = @<Mã>;\nEND;"},
 {id: 'trig', title: 'Trigger chặn dữ liệu sai', hint: 'trigger to ensure ...', tone: 'pink',
  how: 'AFTER INSERT (UPDATE), IF EXISTS dòng SAI trong inserted, rồi RAISERROR và ROLLBACK.',
  code: "CREATE TRIGGER trg_<Tên>\nON <Bảng>\nAFTER INSERT\nAS\nBEGIN\n    IF EXISTS (SELECT 1 FROM inserted WHERE <điều kiện SAI>)\n    BEGIN\n        RAISERROR ('<thông báo>', 16, 1);\n        ROLLBACK TRANSACTION;\n    END\nEND;"},
 {id: 'join', title: 'Nối nhiều bảng', hint: 'list columns from several tables', tone: 'slate',
  how: 'Lần theo khóa ngoại để JOIN từng bảng, cột trùng tên thì ghi bí danh.',
  code: "SELECT A.c1, B.c2, C.c3\nFROM A\nJOIN B ON A.<Khóa> = B.<Khóa>\nJOIN C ON B.<Khóa> = C.<Khóa>\nWHERE ...;"},
 {id: 'tran', title: 'Giao dịch có mức cô lập', hint: 'transaction ... isolation level', tone: 'orange',
  how: 'SET ISOLATION LEVEL → BEGIN TRAN → các lệnh → COMMIT (lỗi thì ROLLBACK).',
  code: "SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\nBEGIN TRY\n    BEGIN TRANSACTION;\n    ...\n    COMMIT TRANSACTION;\nEND TRY\nBEGIN CATCH\n    ROLLBACK TRANSACTION;\nEND CATCH"}
];

/* Phần 2: điền khuyết. Mỗi bộ: tên, CSDL, các câu lệnh có ô [n], đáp án chấp nhận */
window.FILLS = [
 {id: 'F1', title: 'Đề thật 2025-2026', db: 'SALES', real: true, items: [
  {en: 'The following SQL statement is used to list items with a sales quantity greater than 100.', vi: 'Câu lệnh sau liệt kê các sản phẩm có tổng số lượng bán lớn hơn 100.',
   sql: 'SELECT P.ProductID, P.ProductName, SUM(OI.Quantity) AS TotalQuantity\nFROM [16] JOIN OrderItems OI ON [17]\nGROUP BY P.ProductID, P.ProductName HAVING [18];',
   blanks: {16: ['Products P', 'Products AS P'], 17: ['P.ProductID = OI.ProductID', 'OI.ProductID = P.ProductID'], 18: ['SUM(OI.Quantity) > 100']}},
  {en: 'The following SQL statement is used to list all products that were manufactured more than 5 years ago.', vi: 'Câu lệnh sau liệt kê các sản phẩm được sản xuất cách đây hơn 5 năm.',
   sql: 'SELECT ProductID, ProductName, ModelYear\nFROM [19]\nWHERE [20] < YEAR(GETDATE()) - [21];',
   blanks: {19: ['Products'], 20: ['ModelYear'], 21: ['5']}},
  {en: 'The following SQL statement is used to count the number of customers who have placed more than 5 orders.', vi: 'Câu lệnh sau đếm số khách hàng đã đặt hơn 5 đơn hàng.',
   sql: 'SELECT [22] AS NumberOfCustomers\nFROM ( SELECT CustomerID FROM [23] GROUP BY CustomerID\n       [24] [25] ) AS T;',
   blanks: {22: ['COUNT(*)', 'COUNT(CustomerID)'], 23: ['Orders'], 24: ['HAVING'], 25: ['COUNT(OrderID) > 5', 'COUNT(*) > 5']}}]},
 {id: 'F2', title: 'Luyện thêm: Thư viện', db: 'LIBRARY', items: [
  {en: 'The following SQL statement is used to list books that have been borrowed more than 10 times.', vi: 'Câu lệnh sau liệt kê các cuốn sách đã được mượn hơn 10 lần.',
   sql: 'SELECT B.BookID, B.Title, COUNT(*) AS TimesBorrowed\nFROM [1] JOIN LoanDetails LD ON [2]\nGROUP BY B.BookID, B.Title HAVING [3];',
   blanks: {1: ['Books B', 'Books AS B'], 2: ['B.BookID = LD.BookID', 'LD.BookID = B.BookID'], 3: ['COUNT(*) > 10', 'COUNT(LD.LoanID) > 10', 'COUNT(LoanID) > 10']}},
  {en: 'The following SQL statement is used to list all books published more than 10 years ago.', vi: 'Câu lệnh sau liệt kê các sách xuất bản cách đây hơn 10 năm.',
   sql: 'SELECT BookID, Title, PublishYear\nFROM [4]\nWHERE [5] < YEAR(GETDATE()) - [6];',
   blanks: {4: ['Books'], 5: ['PublishYear'], 6: ['10']}},
  {en: 'The following SQL statement is used to count the number of readers who have more than 3 loans.', vi: 'Câu lệnh sau đếm số độc giả có hơn 3 lượt mượn.',
   sql: 'SELECT [7] AS NumberOfReaders\nFROM ( SELECT ReaderID FROM [8] GROUP BY ReaderID\n       [9] [10] ) AS T;',
   blanks: {7: ['COUNT(*)', 'COUNT(ReaderID)'], 8: ['Loans'], 9: ['HAVING'], 10: ['COUNT(LoanID) > 3', 'COUNT(*) > 3']}}]},
 {id: 'F3', title: 'Luyện thêm: Quán cà phê', db: 'COFFEE', items: [
  {en: 'The following SQL statement is used to list drinks with a total quantity sold greater than 50.', vi: 'Câu lệnh sau liệt kê các đồ uống có tổng số lượng bán lớn hơn 50.',
   sql: 'SELECT D.DrinkID, D.DrinkName, SUM(OD.Quantity) AS TotalQuantity\nFROM [1] JOIN OrderDetails OD ON [2]\nGROUP BY D.DrinkID, D.DrinkName HAVING [3];',
   blanks: {1: ['Drinks D', 'Drinks AS D'], 2: ['D.DrinkID = OD.DrinkID', 'OD.DrinkID = D.DrinkID'], 3: ['SUM(OD.Quantity) > 50']}},
  {en: 'The following SQL statement is used to list all orders placed more than 30 days ago that have not been picked up.', vi: 'Câu lệnh sau liệt kê các đơn đặt cách đây hơn 30 ngày mà chưa được lấy.',
   sql: 'SELECT OrderID, CustomerID, OrderDate\nFROM [4]\nWHERE [5] < DATEADD(DAY, -[6], GETDATE()) AND PickupDate IS NULL;',
   blanks: {4: ['Orders'], 5: ['OrderDate'], 6: ['30']}},
  {en: 'The following SQL statement is used to count the number of customers who have placed more than 10 orders.', vi: 'Câu lệnh sau đếm số khách hàng đã đặt hơn 10 đơn.',
   sql: 'SELECT [7] AS NumberOfCustomers\nFROM ( SELECT CustomerID FROM [8] GROUP BY CustomerID\n       [9] [10] ) AS T;',
   blanks: {7: ['COUNT(*)', 'COUNT(CustomerID)'], 8: ['Orders'], 9: ['HAVING'], 10: ['COUNT(OrderID) > 10', 'COUNT(*) > 10']}}]},
 {id: 'F4', title: 'Luyện thêm: Phòng gym', db: 'GYM', items: [
  {en: 'The following SQL statement is used to list classes with a total number of sessions sold greater than 15.', vi: 'Câu lệnh sau liệt kê các lớp có tổng số buổi đã bán lớn hơn 15.',
   sql: 'SELECT C.ClassID, C.ClassName, SUM(SD.Sessions) AS TotalSessions\nFROM [1] JOIN SubscriptionDetails SD ON [2]\nGROUP BY C.ClassID, C.ClassName HAVING [3];',
   blanks: {1: ['Classes C', 'Classes AS C'], 2: ['C.ClassID = SD.ClassID', 'SD.ClassID = C.ClassID'], 3: ['SUM(SD.Sessions) > 15']}},
  {en: 'The following SQL statement is used to list all members who joined more than 2 years ago.', vi: 'Câu lệnh sau liệt kê các hội viên tham gia cách đây hơn 2 năm.',
   sql: 'SELECT MemberID, FullName, JoinDate\nFROM [4]\nWHERE [5] < DATEADD(YEAR, -[6], GETDATE());',
   blanks: {4: ['Members'], 5: ['JoinDate'], 6: ['2']}},
  {en: 'The following SQL statement is used to count the number of members who have more than 1 subscription.', vi: 'Câu lệnh sau đếm số hội viên có hơn 1 gói đăng ký.',
   sql: 'SELECT [7] AS NumberOfMembers\nFROM ( SELECT MemberID FROM [8] GROUP BY MemberID\n       [9] [10] ) AS T;',
   blanks: {7: ['COUNT(*)', 'COUNT(MemberID)'], 8: ['Subscriptions'], 9: ['HAVING'], 10: ['COUNT(SubscriptionID) > 1', 'COUNT(*) > 1']}}]}
];

/* ===== Bổ sung cho Phần 2: dạng câu, lý do và gợi ý từng ô ===== */
window.FILL_TYPES = [
 {name: 'Dạng A · Nối bảng rồi lọc nhóm', look: 'Đề nói "tổng / số lượng ... lớn hơn N" → nối 2 bảng, GROUP BY, điều kiện trên tổng đặt ở HAVING.'},
 {name: 'Dạng B · So với ngày/năm hiện tại', look: 'Đề nói "hơn N năm / N ngày trước" → so cột ngày/năm với GETDATE() trừ N.'},
 {name: 'Dạng C · Đếm nhóm bằng truy vấn con', look: 'Đề nói "đếm số khách có hơn N ..." → bảng con gom nhóm + HAVING, bên ngoài COUNT(*) số dòng.'}
];
(function () {
  const X = {
    F1: [
      {why: '"sales quantity greater than 100" là điều kiện trên TỔNG của từng sản phẩm → HAVING SUM(...) > 100, không dùng WHERE.',
       hints: {16: 'Bảng có ProductName, kèm bí danh P', 17: 'Điều kiện nối: cột mã chung của P và OI', 18: 'Điều kiện trên nhóm: tổng số lượng > 100'}},
      {why: '"manufactured more than 5 years ago" → năm sản xuất nhỏ hơn (năm nay − 5).',
       hints: {19: 'Bảng có cột ModelYear', 20: 'Cột năm sản xuất', 21: 'Số năm đề cho'}},
      {why: 'Bảng con T: mỗi khách có hơn 5 đơn là 1 dòng. Câu ngoài chỉ việc đếm số dòng của T.',
       hints: {22: 'Hàm đếm số dòng của T', 23: 'Bảng chứa các đơn hàng', 24: 'Từ khóa lọc nhóm (đi sau GROUP BY)', 25: 'Điều kiện: số đơn của mỗi khách > 5'}}],
    F2: [
      {why: '"borrowed more than 10 times" là điều kiện trên SỐ LẦN của từng sách → HAVING COUNT(*) > 10.',
       hints: {1: 'Bảng có Title, kèm bí danh B', 2: 'Điều kiện nối: cột mã chung của B và LD', 3: 'Điều kiện trên nhóm: số lần mượn > 10'}},
      {why: '"published more than 10 years ago" → năm xuất bản nhỏ hơn (năm nay − 10).',
       hints: {4: 'Bảng có cột PublishYear', 5: 'Cột năm xuất bản', 6: 'Số năm đề cho'}},
      {why: 'Bảng con T: mỗi độc giả có hơn 3 lượt mượn là 1 dòng. Câu ngoài đếm số dòng của T.',
       hints: {7: 'Hàm đếm số dòng của T', 8: 'Bảng chứa các lượt mượn', 9: 'Từ khóa lọc nhóm (đi sau GROUP BY)', 10: 'Điều kiện: số lượt mượn > 3'}}],
    F4: [
      {why: '"total number of sessions sold greater than 15" là điều kiện trên TỔNG của từng lớp → HAVING SUM(...) > 15.',
       hints: {1: 'Bảng có ClassName, kèm bí danh C', 2: 'Điều kiện nối: cột mã chung của C và SD', 3: 'Điều kiện trên nhóm: tổng số buổi > 15'}},
      {why: '"joined more than 2 years ago" → ngày tham gia nhỏ hơn (hôm nay − 2 năm), tính bằng DATEADD.',
       hints: {4: 'Bảng có cột JoinDate', 5: 'Cột ngày tham gia', 6: 'Số năm đề cho'}},
      {why: 'Bảng con T: mỗi hội viên có hơn 1 gói là 1 dòng. Câu ngoài đếm số dòng của T.',
       hints: {7: 'Hàm đếm số dòng của T', 8: 'Bảng chứa các gói đăng ký', 9: 'Từ khóa lọc nhóm (đi sau GROUP BY)', 10: 'Điều kiện: số gói > 1'}}],
    F3: [
      {why: '"total quantity sold greater than 50" là điều kiện trên TỔNG của từng đồ uống → HAVING SUM(...) > 50.',
       hints: {1: 'Bảng có DrinkName, kèm bí danh D', 2: 'Điều kiện nối: cột mã chung của D và OD', 3: 'Điều kiện trên nhóm: tổng số lượng > 50'}},
      {why: '"placed more than 30 days ago" → ngày đặt nhỏ hơn (hôm nay − 30 ngày), tính bằng DATEADD.',
       hints: {4: 'Bảng có cột OrderDate', 5: 'Cột ngày đặt', 6: 'Số ngày đề cho'}},
      {why: 'Bảng con T: mỗi khách có hơn 10 đơn là 1 dòng. Câu ngoài đếm số dòng của T.',
       hints: {7: 'Hàm đếm số dòng của T', 8: 'Bảng chứa các đơn hàng', 9: 'Từ khóa lọc nhóm (đi sau GROUP BY)', 10: 'Điều kiện: số đơn > 10'}}]
  };
  FILLS.forEach(f => f.items.forEach((it, i) => Object.assign(it, X[f.id][i], {type: i})));
  // Bộ luyện thêm đánh số ô [16]–[25] giống đề thật
  const sh = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [+k + 15, v]));
  FILLS.filter(f => !f.real).forEach(f => f.items.forEach(it => { it.sql = it.sql.replace(/\[(\d+)\]/g, (_, n) => `[${+n + 15}]`); it.blanks = sh(it.blanks); it.hints = sh(it.hints) }));
})();

/* ===== Bổ sung cho Phần 3: nhận dạng đề, hình minh họa, cách điền khung ===== */
(function () {
  const X = {
    never: {n: 1, name: 'Tìm cái CHƯA TỪNG xảy ra', keys: ['never', 'no member has', 'not been', 'have not'],
      look: 'Đề hỏi những thứ ở bảng A mà KHÔNG có dòng nào ở bảng B (khách chưa đặt đơn, sách chưa ai mượn…).',
      flow: ['Duyệt từng dòng bảng chính', 'Tìm dòng khớp ở bảng giao dịch', 'Không tìm thấy → giữ lại'],
      demo: [{t: 'Khách hàng', h: ['Mã', 'Tên'], r: [['1', 'An'], ['2', 'Bình'], ['3', 'Chi']], hl: [1]},
             {op: 'NOT EXISTS'},
             {t: 'Đơn hàng', h: ['Đơn', 'Mã KH'], r: [['10', '1'], ['11', '3'], ['12', '1']]},
             {op: 'không có đơn → giữ'},
             {t: 'Kết quả', h: ['Tên'], r: [['Bình']], res: 1}],
      note: 'Bình (mã 2) không có đơn nào trong bảng Đơn hàng nên được giữ lại.'},
    top: {n: 2, name: 'Top N … nhiều nhất', keys: ['top 3', 'highest', 'most'],
      look: 'Đề hỏi N thứ có tổng (số lượng, số buổi…) lớn nhất → gộp nhóm, cộng tổng, xếp giảm dần, lấy N dòng đầu.',
      flow: ['JOIN để có tên', 'GROUP BY + SUM', 'ORDER BY tổng DESC', 'TOP 3'],
      demo: [{t: 'Chi tiết bán', h: ['SP', 'SL'], r: [['A', '5'], ['B', '10'], ['A', '3'], ['C', '2'], ['D', '6']]},
             {op: 'SUM theo SP'},
             {t: 'Tổng', h: ['SP', 'Tổng'], r: [['B', '10'], ['A', '8'], ['D', '6'], ['C', '2']], hl: [0, 1, 2]},
             {op: 'TOP 3'},
             {t: 'Kết quả', h: ['SP', 'Tổng'], r: [['B', '10'], ['A', '8'], ['D', '6']], res: 1}],
      note: 'Cộng theo từng sản phẩm, xếp giảm dần rồi cắt lấy 3 dòng đầu.'},
    trig: {n: 3, name: 'Trigger chặn dữ liệu sai', keys: ['trigger', 'ensure', 'constraint', 'maximum', 'every time'],
      look: 'Đề nói "Create a trigger to ensure …" → khi thêm/sửa mà có dòng vi phạm thì báo lỗi và hủy.',
      flow: ['INSERT / UPDATE vào bảng', 'Dòng mới nằm trong bảng inserted', 'IF EXISTS dòng SAI', 'RAISERROR + ROLLBACK'],
      demo: [{t: 'Lệnh INSERT', h: ['Đơn', 'Ngày đặt'], r: [['20', '2099-01-01']]},
             {op: 'inserted'},
             {t: 'Kiểm tra', h: ['Điều kiện SAI'], r: [['Ngày đặt > hôm nay ✔']], hl: [0]},
             {op: 'ROLLBACK'},
             {t: 'Kết quả', h: ['Bảng Đơn hàng'], r: [['Không thêm được']], res: 1}],
      note: 'Viết điều kiện cho dòng SAI. Có dòng sai thì báo lỗi và hủy cả lệnh; dòng đúng đi qua bình thường.'},
    proc: {n: 4, name: 'Thủ tục tính tiền / đếm', keys: ['stored procedure', 'receives', 'returns', 'calculate', 'input'],
      look: 'Đề nói "Create a stored procedure that receives X and returns …" → tham số @X, JOIN tới bảng có giá, SUM rồi lọc theo @X.',
      flow: ['Nhận tham số @Mã', 'JOIN tới bảng có giá', 'SUM(SL × Giá × (1 − Giảm))', 'WHERE … = @Mã'],
      demo: [{t: 'Gọi', h: ['EXEC sp_…'], r: [['@CustomerID = 1']]},
             {op: 'lọc + nhân'},
             {t: 'Dòng của KH 1', h: ['SL', 'Giá', 'Giảm', 'Thành tiền'], r: [['2', '50k', '0,1', '90k'], ['1', '30k', '0', '30k']]},
             {op: 'SUM'},
             {t: 'Kết quả', h: ['Tổng tiền'], r: [['120k']], res: 1}],
      note: 'Mỗi dòng tính SL × Giá × (1 − Giảm), rồi cộng lại cho đúng khách được truyền vào.'},
    having: {n: 5, name: 'Từ N trở lên / cả hai', keys: ['at least', 'more than', 'both', 'only for'],
      look: 'Đề có "at least / only for … who have" → điều kiện trên NHÓM nên đặt ở HAVING; "both A and B" → IN (A,B) và COUNT(DISTINCT) = 2.',
      flow: ['WHERE lọc từng dòng', 'GROUP BY theo người', 'COUNT / SUM', 'HAVING lọc nhóm'],
      demo: [{t: 'Lượt mượn chưa trả', h: ['Độc giả'], r: [['An'], ['An'], ['Bình'], ['Chi'], ['Chi'], ['Chi']]},
             {op: 'COUNT theo người'},
             {t: 'Đếm', h: ['Độc giả', 'Số'], r: [['An', '2'], ['Bình', '1'], ['Chi', '3']], hl: [0, 2]},
             {op: 'HAVING ≥ 2'},
             {t: 'Kết quả', h: ['Độc giả', 'Số'], r: [['An', '2'], ['Chi', '3']], res: 1}],
      note: 'WHERE lọc trước khi gộp, HAVING lọc sau khi gộp. Bình chỉ có 1 lượt nên bị loại.'},
    join: {n: 6, name: 'Nối nhiều bảng lấy cột', keys: ['list', 'where departure'],
      look: 'Đề liệt kê cột nằm ở nhiều bảng → lần theo khóa ngoại nối từng bảng, rồi WHERE.',
      flow: ['Xem mỗi cột thuộc bảng nào', 'Nối bảng theo khóa ngoại', 'WHERE điều kiện'],
      demo: [{t: 'CUSTOMER', h: ['CUSTOMER_ID', 'Tên'], r: [['C1', 'Thùy']]},
             {op: 'CUSTOMER_ID'},
             {t: 'BOOKING', h: ['CUSTOMER_ID', 'FLIGHT_ID'], r: [['C1', 'VN745']]},
             {op: 'FLIGHT_ID'},
             {t: 'FLIGHT', h: ['FLIGHT_ID', 'DEPARTURE'], r: [['VN745', 'Da Nang']], res: 1}],
      note: 'BOOKING là bảng ở giữa, giữ cả hai khóa nên nối được CUSTOMER với FLIGHT.'},
    tran: {n: 7, name: 'Giao dịch có mức cô lập', keys: ['transaction', 'isolation level'],
      look: 'Đề có "transaction … isolation level" → SET mức cô lập, BEGIN TRAN, làm việc, COMMIT; lỗi thì ROLLBACK.',
      flow: ['SET TRANSACTION ISOLATION LEVEL', 'BEGIN TRANSACTION', 'Các lệnh', 'COMMIT (lỗi → ROLLBACK)'],
      demo: [{t: 'Đặt hàng 3 cái', h: ['Tồn kho'], r: [['10']]},
             {op: 'đủ hàng?'},
             {t: 'Trong giao dịch', h: ['Việc'], r: [['UPDATE tồn kho − 3'], ['INSERT hóa đơn']]},
             {op: 'COMMIT'},
             {t: 'Kết quả', h: ['Tồn kho'], r: [['7']], res: 1}],
      note: 'Hoặc làm trọn cả hai việc, hoặc không làm gì (ROLLBACK). Chỉ đọc dữ liệu → READ COMMITTED; đọc rồi sửa → SERIALIZABLE.'}
  };
  PATTERNS.forEach(p => Object.assign(p, X[p.id]));
  PATTERNS.sort((a, b) => a.n - b.n);
})();

/* Cách điền khung mẫu cho từng bài: [chỗ trống trong khung, giá trị của bài này] */
window.ESSAY_MAP = {
  E01: [['Bảng chính', 'Customers C'], ['Bảng giao dịch', 'Orders O'], ['Khóa nối', 'CustomerID']],
  E02: [['Bảng có tên', 'Products P'], ['Bảng chi tiết', 'OrderItems OI'], ['Cột cộng tổng', 'OI.Quantity'], ['Nhóm theo', 'ProductID, ProductName']],
  E03: [['Bảng', 'Orders'], ['Sự kiện', 'AFTER INSERT ("when inserting")'], ['Điều kiện SAI', 'OrderDate > CAST(GETDATE() AS DATE)']],
  E04: [['Tham số', 'không có (tính cho mọi dòng)'], ['Bảng chi tiết', 'OrderItems OI'], ['Bảng có giá', 'Products P'], ['Công thức', 'Quantity * ListPrice * (1 - Discount)']],
  E05: [['WHERE (từng dòng)', 'L.ReturnDate IS NULL — chưa trả'], ['Nhóm theo', 'ReaderID, FullName'], ['Hàm gộp', 'COUNT(*)'], ['HAVING (nhóm)', 'COUNT(*) >= 2 — "at least 2"']],
  E06: [['Bảng chính', 'Readers R'], ['Bảng giao dịch', 'Loans L'], ['Khóa nối', 'ReaderID']],
  E07: [['Tham số', '@LoanID INT'], ['Bảng chi tiết', 'LoanDetails LD'], ['Bảng có giá', 'Books B (FinePerDay)'], ['Công thức', 'SUM(LateDays * FinePerDay)']],
  E08: [['Bảng', 'LoanDetails'], ['Sự kiện', 'AFTER INSERT, UPDATE ("inserting or updating")'], ['Điều kiện SAI', 'LateDays < 0']],
  E09: [['Bảng chính', 'Classes C'], ['Bảng giao dịch', 'SubscriptionDetails SD'], ['Khóa nối', 'ClassID']],
  E10: [['Bảng có tên', 'Classes C'], ['Bảng chi tiết', 'SubscriptionDetails SD'], ['Cột cộng tổng', 'SD.Sessions'], ['Nhóm theo', 'ClassID, ClassName']],
  E11: [['Tham số', '@MemberID INT'], ['Đường nối', 'Subscriptions → SubscriptionDetails → Classes'], ['Công thức', 'Sessions * PricePerSession * (1 - Discount)'], ['Lọc', 'S.MemberID = @MemberID']],
  E12: [['Bảng', 'SubscriptionDetails'], ['Sự kiện', 'AFTER INSERT'], ['Điều kiện SAI', 'Sessions <= 0 (đề muốn > 0)']],
  E13: [['Đường nối', 'Customers → Orders → OrderDetails'], ['Nhóm theo', 'CustomerID, FullName'], ['Hàm gộp', 'SUM(OD.Quantity)'], ['HAVING (nhóm)', 'SUM(OD.Quantity) >= 20']],
  E14: [['Bảng chính', 'Drinks D'], ['Bảng giao dịch', 'OrderDetails OD'], ['Khóa nối', 'DrinkID']],
  E15: [['Tham số', '@CustomerID INT'], ['Đường nối', 'Orders → OrderDetails → Drinks'], ['Công thức', 'Quantity * Price * (1 - Discount)'], ['Lọc', 'O.CustomerID = @CustomerID']],
  E16: [['Bảng', 'OrderDetails'], ['Sự kiện', 'AFTER INSERT'], ['Điều kiện SAI', 'Discount NOT BETWEEN 0 AND 0.5']],
  E17: [['Cột của CUSTOMER', 'CUSTOMER_ID, FIRSTNAME, LASTNAME'], ['Cột của BOOKING', 'FLIGHT_ID, CLASS'], ['Cột của FLIGHT', 'AIRLINE, NUM_OF_SEATS, DEPARTURE'], ['WHERE', "F.DEPARTURE = 'Da Nang(DAD)'"]],
  E18: [['WHERE (từng dòng)', "FLIGHT_ID IN ('PA551', 'VN745')"], ['Nhóm theo', 'CUSTOMER_ID, FIRSTNAME, LASTNAME'], ['HAVING (nhóm)', 'COUNT(DISTINCT FLIGHT_ID) = 2 — "both"']],
  E19: [['Tham số', '@CustomerID VARCHAR(10)'], ['Biến', '@Name, @Total (DECLARE)'], ['Gán giá trị', 'SELECT @Name = …, SELECT @Total = COUNT(*)'], ['In ra', "PRINT '…' + @Name + … + CAST(@Total AS VARCHAR)"]],
  E20: [['Bảng', 'BOOKING'], ['Sự kiện', 'AFTER INSERT, UPDATE'], ['Điều kiện SAI', "chuyến có > 2 vé CLASS = 'first' (GROUP BY + HAVING)"]],
  E21: [['Mức cô lập', 'READ COMMITTED (chỉ đọc)'], ['Trong giao dịch', 'SUM(price * inv_quantity) theo nhân viên'], ['Kết thúc', 'COMMIT TRANSACTION']],
  E22: [['Bảng', 'Invoice'], ['Sự kiện', 'AFTER INSERT, UPDATE, DELETE'], ['Phân biệt', 'có inserted + deleted = UPDATE; chỉ inserted = INSERT; còn lại = DELETE']],
  E23: [['Tham số', '@ProdID, @CusID, @EmpID, @Qty'], ['Mức cô lập', 'SERIALIZABLE (đọc rồi sửa tồn kho)'], ['Thiếu hàng', 'ROLLBACK + PRINT thất bại + RETURN'], ['Đủ hàng', 'UPDATE tồn kho, INSERT hóa đơn, COMMIT, PRINT thành công']]
};
