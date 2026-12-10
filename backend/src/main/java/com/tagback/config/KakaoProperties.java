package com.tagback.config;

import java.net.URI;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import com.tagback.exception.*;

@Component
public class KakaoProperties {
    public final String clientId;
    public final String clientSecret;
    public final String redirectUri;
    @Value("${tagback.kakao.pc-redirect-uri:}")
    public String pcRedirectUri = "";
    public String forOrigin(String origin) {
        requireConfigured();
        if(origin == null) return redirectUri;
        for(String candidate : new String[]{redirectUri,pcRedirectUri}) {
            if(candidate.isBlank()) continue;
            URI u;
            try { u=URI.create(candidate); } catch(IllegalArgumentException e) { throw new AuthException(AuthErrorCode.OAUTH_NOT_CONFIGURED); }
            if(!"https".equals(u.getScheme()) || u.getHost()==null || u.getRawUserInfo()!=null || u.getRawQuery()!=null || u.getRawFragment()!=null || !"/api/v1/auth/kakao/callback".equals(u.getPath()))
                throw new AuthException(AuthErrorCode.OAUTH_NOT_CONFIGURED);
            if((u.getScheme()+"://"+u.getRawAuthority()).equals(origin)) return candidate;
        }
        throw new AuthException(AuthErrorCode.OAUTH_NOT_CONFIGURED);
    }
    public void validateRedirect(String redirect) {
        requireConfigured();
        if (!redirectUri.equals(redirect) && (pcRedirectUri.isBlank() || !pcRedirectUri.equals(redirect)))
            throw new AuthException(AuthErrorCode.OAUTH_NOT_CONFIGURED);
    }
    public KakaoProperties(@Value("${tagback.kakao.client-id:}") String id,
                           @Value("${tagback.kakao.client-secret:}") String secret,
                           @Value("${tagback.kakao.redirect-uri:}") String redirect) {
        clientId = id; clientSecret = secret; redirectUri = redirect;
    }
    public void requireConfigured() {
        try {
            URI uri = URI.create(redirectUri);
            if (clientId.isBlank() || clientSecret.isBlank() || !"https".equals(uri.getScheme())
                    || uri.getHost() == null || uri.getRawUserInfo() != null || uri.getRawQuery() != null
                    || uri.getRawFragment() != null || !"/api/v1/auth/kakao/callback".equals(uri.getPath()))
                throw new IllegalArgumentException();
        } catch (IllegalArgumentException e) { throw new AuthException(AuthErrorCode.OAUTH_NOT_CONFIGURED); }
    }
}
