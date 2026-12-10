package com.tagback.service;

import com.tagback.config.AdminPrincipal;
import com.tagback.exception.*;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.Clock;
import java.sql.Timestamp;

@Service
public class UserDeletionService {
    private final JdbcTemplate db;
    private final Clock clock;
    public UserDeletionService(JdbcTemplate db, Clock clock) {this.db=db;this.clock=clock;}
    @Transactional
    public void delete(long id, AdminPrincipal admin) {
        if (!admin.representative() || !"WEB".equals(admin.channel()) || admin.mustChangePassword())
            throw new AuthException(AuthErrorCode.FORBIDDEN);
        var identities=db.queryForList("select kakao_user_id from users where user_id=?",Long.class,id);
        if(identities.isEmpty()) throw new AuthException(AuthErrorCode.ACCOUNT_NOT_FOUND);
        if(identities.getFirst()!=null) db.queryForList("select pg_advisory_xact_lock(?)",identities.getFirst());
        var rows=db.queryForList("select role,deleted_at from users where user_id=? for update",id);
        if(rows.isEmpty()) throw new AuthException(AuthErrorCode.ACCOUNT_NOT_FOUND);
        if(!"USER".equals(rows.getFirst().get("role"))) throw new AuthException(AuthErrorCode.FORBIDDEN);
        if(rows.getFirst().get("deleted_at")!=null) return;
        if(Boolean.TRUE.equals(db.queryForObject("select exists(select 1 from rentals where user_id=? and returned_at is null)",Boolean.class,id)))
            throw new AuthException(AuthErrorCode.USER_DELETE_CONFLICT);
        var now=Timestamp.from(clock.instant());
        db.update("update users set deleted_at=? where user_id=?",now,id);
        db.update("update login_sessions set revoked_at=?,revoked_reason='LOGOUT' where user_id=? and revoked_at is null",now,id);
        db.update("update browser_registrations set revoked_at=? where user_id=? and revoked_at is null",now,id);
        db.update("insert into user_deletion_audit(user_id,admin_session_id,deleted_at) values (?,?,?)",id,admin.sessionId(),now);
    }
}
