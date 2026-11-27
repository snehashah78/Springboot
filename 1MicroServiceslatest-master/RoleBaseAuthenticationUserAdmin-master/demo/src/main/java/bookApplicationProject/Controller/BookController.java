package bookApplicationProject.Controller;

import bookApplicationProject.Entity.Book;
import bookApplicationProject.Services.BookService;
import org.apache.coyote.Response;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;

import java.util.List;

@RestController
@RequestMapping("/book/v1")
public class BookController {

    private final BookService bookService;
    @Autowired
    public BookController(BookService bookService){

        this.bookService=bookService;
    }
    @PostMapping("/addBook")
    public ResponseEntity<Book> addBook(@RequestBody Book book){
    Book saveBook = bookService.addBook(book);
    return ResponseEntity.ok(saveBook);
    }

    @GetMapping("/getBook/{bookName}")
    public ResponseEntity<Book> getBookByName(@PathVariable("bookName") String name){
        final Book bookByName=bookService.getBookByName(name);
        return ResponseEntity.ok(bookByName);
    }

    @PutMapping("/updateBook")
    public ResponseEntity<Book> updateBook(@RequestBody Book book){
        Book updatedBook=bookService.updateBook(book);
        return ResponseEntity.ok(updatedBook);
    }

    @DeleteMapping("/deleteBook/{id}")
    public ResponseEntity<Book> deleteBook(@PathVariable("id") Integer id){
        bookService.deleteBook(id);
        return ResponseEntity.ok().build();
    }

    //url mapping code for pagination
    @GetMapping("/books")
    public Page<Book> getBooks(
            @RequestParam int page,
            @RequestParam int size){

        return bookService.getAllBooks(page, size);
    }


    @GetMapping("/sortBooks")
    public List<Book> sortBooks(){

        return bookService.sortBooks();
    }


    //hard code for pagination
    @GetMapping("/books1")
    public Page<Book> getBooks(){

        return bookService.getBooks();
    }

    @GetMapping("/printing")
    public String getPrint(){
        return "hii i am fine";
    }



}