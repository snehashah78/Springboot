package bookApplicationProject.JWT;

import io.jsonwebtoken.*;

import io.jsonwebtoken.security.Keys;

import java.security.Key;

import java.util.Date;

public class JwtUtil {

    private static final String SECRET =
            "mysecretkeymysecretkeymysecretkey12";

    private static final Key key =
            Keys.hmacShaKeyFor(SECRET.getBytes());

    // Generate Token

    public static String generateToken(String username){

        return Jwts.builder()

                .setSubject(username)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(System.currentTimeMillis() + 1000 * 60 * 60)
                )

                .signWith(key, SignatureAlgorithm.HS256)

                .compact();
    }


    public static String extractUsername(String token){

        return Jwts.parserBuilder()

                .setSigningKey(key)

                .build()

                .parseClaimsJws(token)

                .getBody()

                .getSubject();
    }



    public static boolean validateToken(
            String token,
            String username
    ){

        String extractedUsername = extractUsername(token);

        return extractedUsername.equals(username)
                && !isTokenExpired(token);
    }


    private static boolean isTokenExpired(String token){

        Date expiration = Jwts.parserBuilder()

                .setSigningKey(key)

                .build()

                .parseClaimsJws(token)

                .getBody()

                .getExpiration();

        return expiration.before(new Date());
    }
}